import { useState, useMemo } from "react";
import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { useGetTasks, useUpdateTask, Task, TaskQuadrant, getGetTasksQueryKey } from "@workspace/api-client-react";
import { TaskCard } from "@/components/task-card";
import { TaskModal } from "@/components/task-modal";
import { useQueryClient } from "@tanstack/react-query";
import { 
  DndContext, 
  DragOverlay, 
  closestCorners, 
  KeyboardSensor, 
  PointerSensor, 
  useSensor, 
  useSensors, 
  DragStartEvent, 
  DragEndEvent 
} from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy, useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { getQuadrantLabel } from "@/lib/utils";

interface SortableTaskItemProps {
  task: Task;
  onEdit: (task: Task) => void;
}

function SortableTaskItem({ task, onEdit }: SortableTaskItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id.toString(), data: task });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners} className="mb-3 cursor-grab active:cursor-grabbing touch-none">
      <TaskCard task={task} onEdit={onEdit} isCompact />
    </div>
  );
}

export default function MatrixPage() {
  const queryClient = useQueryClient();
  const { data: tasks, isLoading } = useGetTasks();
  const updateMutation = useUpdateTask();
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [activeTask, setActiveTask] = useState<Task | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor)
  );

  const quadrantTasks = useMemo(() => {
    if (!tasks) return { q1: [], q2: [], q3: [], q4: [] };
    return {
      q1: tasks.filter(t => t.quadrant === TaskQuadrant.urgent_important),
      q2: tasks.filter(t => t.quadrant === TaskQuadrant.important_not_urgent),
      q3: tasks.filter(t => t.quadrant === TaskQuadrant.urgent_not_important),
      q4: tasks.filter(t => t.quadrant === TaskQuadrant.neither),
    };
  }, [tasks]);

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    setActiveTask(active.data.current as Task);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    setActiveTask(null);
    const { active, over } = event;
    
    if (!over) return;

    const taskId = parseInt(active.id as string);
    const task = tasks?.find(t => t.id === taskId);
    
    // Droppable container id is the quadrant name (e.g. 'urgent_important')
    const targetQuadrant = over.id as TaskQuadrant;

    if (task && task.quadrant !== targetQuadrant && Object.values(TaskQuadrant).includes(targetQuadrant)) {
      // Determine new boolean values based on target quadrant
      let isUrgent = task.isUrgent;
      let isImportant = task.isImportant;

      switch (targetQuadrant) {
        case TaskQuadrant.urgent_important: isUrgent = true; isImportant = true; break;
        case TaskQuadrant.important_not_urgent: isUrgent = false; isImportant = true; break;
        case TaskQuadrant.urgent_not_important: isUrgent = true; isImportant = false; break;
        case TaskQuadrant.neither: isUrgent = false; isImportant = false; break;
      }

      // Optimistic update
      queryClient.setQueryData(getGetTasksQueryKey(), (old: Task[] | undefined) => {
        if (!old) return old;
        return old.map(t => t.id === taskId ? { ...t, quadrant: targetQuadrant, isUrgent, isImportant } : t);
      });

      // API call
      updateMutation.mutate(
        { id: taskId, data: { isUrgent, isImportant } },
        {
          onError: () => {
            queryClient.invalidateQueries({ queryKey: getGetTasksQueryKey() }); // Revert on error
          }
        }
      );
    }
  };

  const QuadrantColumn = ({ id, title, subtitle, tasks, className }: { id: TaskQuadrant, title: string, subtitle: string, tasks: Task[], className: string }) => (
    <div className={`flex flex-col h-[calc(50vh-80px)] min-h-[300px] p-4 rounded-2xl ${className} border-2`}>
      <div className="mb-4">
        <h3 className="font-display font-bold text-lg">{title}</h3>
        <p className="text-xs opacity-70 font-medium uppercase tracking-wider">{subtitle}</p>
      </div>
      <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
        <SortableContext id={id} items={tasks.map(t => t.id.toString())} strategy={verticalListSortingStrategy}>
          <div className="min-h-full">
            {tasks.map(task => (
              <SortableTaskItem key={task.id} task={task} onEdit={(t) => { setSelectedTask(t); setIsModalOpen(true); }} />
            ))}
            {tasks.length === 0 && (
              <div className="h-24 border-2 border-dashed border-current opacity-20 rounded-xl flex items-center justify-center">
                Glisser ici
              </div>
            )}
          </div>
        </SortableContext>
      </div>
    </div>
  );

  return (
    <Layout 
      title="Matrice d'Eisenhower"
      actions={
        <Button 
          onClick={() => { setSelectedTask(null); setIsModalOpen(true); }}
          className="bg-accent hover:bg-accent/90 text-white rounded-xl shadow-lg shadow-accent/20"
        >
          <Plus className="w-5 h-5 mr-2" /> Nouvelle tâche
        </Button>
      }
    >
      <div className="h-full flex flex-col">
        {!isLoading && (
          <DndContext sensors={sensors} collisionDetection={closestCorners} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 flex-1">
              {/* Top Left: Urgent & Important */}
              <QuadrantColumn 
                id={TaskQuadrant.urgent_important}
                title={getQuadrantLabel(TaskQuadrant.urgent_important)}
                subtitle="Urgent & Important"
                tasks={quadrantTasks.q1}
                className="matrix-q1"
              />
              
              {/* Top Right: Important, Not Urgent */}
              <QuadrantColumn 
                id={TaskQuadrant.important_not_urgent}
                title={getQuadrantLabel(TaskQuadrant.important_not_urgent)}
                subtitle="Important, Pas urgent"
                tasks={quadrantTasks.q2}
                className="matrix-q2"
              />

              {/* Bottom Left: Urgent, Not Important */}
              <QuadrantColumn 
                id={TaskQuadrant.urgent_not_important}
                title={getQuadrantLabel(TaskQuadrant.urgent_not_important)}
                subtitle="Urgent, Pas important"
                tasks={quadrantTasks.q3}
                className="matrix-q3"
              />

              {/* Bottom Right: Not Urgent, Not Important */}
              <QuadrantColumn 
                id={TaskQuadrant.neither}
                title={getQuadrantLabel(TaskQuadrant.neither)}
                subtitle="Ni urgent, ni important"
                tasks={quadrantTasks.q4}
                className="matrix-q4"
              />
            </div>

            <DragOverlay>
              {activeTask ? (
                <div className="opacity-80 rotate-2 scale-105 transition-transform">
                  <TaskCard task={activeTask} onEdit={() => {}} isCompact />
                </div>
              ) : null}
            </DragOverlay>
          </DndContext>
        )}
      </div>

      <TaskModal 
        open={isModalOpen} 
        onOpenChange={setIsModalOpen} 
        task={selectedTask}
      />
    </Layout>
  );
}
