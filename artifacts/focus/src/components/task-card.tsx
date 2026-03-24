import { Task, TaskPriority, TaskStatus, useDeleteTask, useUpdateTask, getGetTasksQueryKey, getGetStatsQueryKey } from "@workspace/api-client-react";
import { format, parseISO } from "date-fns";
import { fr } from "date-fns/locale";
import { Calendar, Edit2, Trash2, AlertCircle, Circle, CheckCircle2, LayoutGrid } from "lucide-react";
import { cn, getQuadrantLabel, getPriorityLabel, getStatusLabel } from "@/lib/utils";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  className?: string;
  isCompact?: boolean;
}

export function TaskCard({ task, onEdit, className, isCompact = false }: TaskCardProps) {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const isDone = task.status === TaskStatus.done;

  const deleteMutation = useDeleteTask({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getGetTasksQueryKey() });
        queryClient.invalidateQueries({ queryKey: getGetStatsQueryKey() });
        toast({ title: "Tâche supprimée", description: "La tâche a été supprimée avec succès." });
      },
    },
  });

  const updateMutation = useUpdateTask({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getGetTasksQueryKey() });
        queryClient.invalidateQueries({ queryKey: getGetStatsQueryKey() });
      },
    },
  });

  const toggleDone = () => {
    const newStatus = isDone ? TaskStatus.todo : TaskStatus.done;
    const newProgress = isDone ? task.progress : 100;
    updateMutation.mutate(
      { id: task.id, data: { status: newStatus, progress: newProgress } },
      {
        onSuccess: () => {
          toast({
            title: isDone ? "Tâche réouverte" : "Tâche terminée !",
            description: isDone ? "La tâche a été marquée comme à faire." : "Félicitations, tâche accomplie.",
          });
        },
      }
    );
  };

  const priorityColors = {
    [TaskPriority.high]: "bg-red-100 text-red-700 border-red-200",
    [TaskPriority.medium]: "bg-amber-100 text-amber-700 border-amber-200",
    [TaskPriority.low]: "bg-green-100 text-green-700 border-green-200",
  };

  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && !isDone;

  return (
    <div className={cn(
      "group bg-card rounded-xl p-4 sm:p-5 border border-border shadow-sm hover:shadow-md transition-all duration-200 relative overflow-hidden",
      isDone && "opacity-70",
      className
    )}>
      {/* Progress bar at top */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-muted">
        <div
          className={cn("h-full transition-all duration-500", isDone ? "bg-emerald-500" : "bg-accent")}
          style={{ width: `${task.progress}%` }}
        />
      </div>

      <div className="flex items-start gap-3 mt-1">
        {/* Done toggle — always visible */}
        <button
          onClick={toggleDone}
          disabled={updateMutation.isPending}
          className={cn(
            "flex-shrink-0 mt-0.5 transition-all duration-200 rounded-full",
            isDone ? "text-emerald-500 hover:text-emerald-600" : "text-muted-foreground/40 hover:text-emerald-500"
          )}
          title={isDone ? "Marquer comme à faire" : "Marquer comme terminée"}
        >
          {isDone
            ? <CheckCircle2 className="w-5 h-5" />
            : <Circle className="w-5 h-5" />
          }
        </button>

        {/* Main content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-2">
            <div className="flex flex-wrap gap-1.5">
              <span className={cn("px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider border", priorityColors[task.priority])}>
                {getPriorityLabel(task.priority)}
              </span>
              {!isDone && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider border bg-slate-100 text-slate-700 border-slate-200">
                  {getStatusLabel(task.status)}
                </span>
              )}
            </div>

            {/* Action buttons — always visible */}
            <div className="flex items-center gap-1 flex-shrink-0">
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7 text-muted-foreground hover:text-foreground"
                onClick={() => onEdit(task)}
                title="Modifier"
              >
                <Edit2 className="h-3.5 w-3.5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7 text-muted-foreground hover:text-destructive"
                onClick={() => deleteMutation.mutate({ id: task.id })}
                disabled={deleteMutation.isPending}
                title="Supprimer"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>

          <h3 className={cn(
            "font-display font-semibold text-base mb-1 line-clamp-2",
            isDone ? "text-muted-foreground line-through" : "text-foreground"
          )}>
            {task.title}
          </h3>

          {!isCompact && task.description && (
            <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
              {task.description}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2 pt-3 text-xs text-muted-foreground border-t border-border/50">
            <div className="flex items-center gap-1 font-medium">
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>{getQuadrantLabel(task.quadrant)}</span>
            </div>

            {task.dueDate && (
              <div className={cn("flex items-center gap-1 font-medium", isOverdue ? "text-destructive" : "")}>
                {isOverdue ? <AlertCircle className="w-3.5 h-3.5" /> : <Calendar className="w-3.5 h-3.5" />}
                <span>{format(parseISO(task.dueDate), "d MMM", { locale: fr })}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
