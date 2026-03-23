import { useState } from "react";
import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search, SlidersHorizontal } from "lucide-react";
import { useGetTasks, TaskStatus, TaskPriority, Task } from "@workspace/api-client-react";
import { TaskCard } from "@/components/task-card";
import { TaskModal } from "@/components/task-modal";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";

export default function TasksPage() {
  const { data: tasks, isLoading } = useGetTasks();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [priorityFilter, setPriorityFilter] = useState<string>("all");

  const filteredTasks = tasks?.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(search.toLowerCase()) || 
                          (task.description && task.description.toLowerCase().includes(search.toLowerCase()));
    const matchesStatus = statusFilter === "all" || task.status === statusFilter;
    const matchesPriority = priorityFilter === "all" || task.priority === priorityFilter;
    return matchesSearch && matchesStatus && matchesPriority;
  }) || [];

  const handleEdit = (task: Task) => {
    setSelectedTask(task);
    setIsModalOpen(true);
  };

  return (
    <Layout 
      title="Tâches"
      actions={
        <Button 
          onClick={() => { setSelectedTask(null); setIsModalOpen(true); }}
          className="bg-accent hover:bg-accent/90 text-white rounded-xl shadow-lg shadow-accent/20"
        >
          <Plus className="w-5 h-5 mr-2" /> Nouvelle tâche
        </Button>
      }
    >
      <div className="space-y-6">
        {/* Filters Bar */}
        <div className="flex flex-col sm:flex-row gap-4 bg-card p-4 rounded-2xl border border-border shadow-sm">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input 
              placeholder="Rechercher une tâche..." 
              className="pl-10 h-11 rounded-xl bg-background"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          
          <div className="flex gap-4">
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[160px] h-11 rounded-xl bg-background">
                <SlidersHorizontal className="w-4 h-4 mr-2 text-muted-foreground" />
                <SelectValue placeholder="Statut" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous les statuts</SelectItem>
                <SelectItem value={TaskStatus.todo}>À faire</SelectItem>
                <SelectItem value={TaskStatus.in_progress}>En cours</SelectItem>
                <SelectItem value={TaskStatus.done}>Terminé</SelectItem>
              </SelectContent>
            </Select>

            <Select value={priorityFilter} onValueChange={setPriorityFilter}>
              <SelectTrigger className="w-[160px] h-11 rounded-xl bg-background">
                <SelectValue placeholder="Priorité" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Toutes priorités</SelectItem>
                <SelectItem value={TaskPriority.high}>Haute</SelectItem>
                <SelectItem value={TaskPriority.medium}>Moyenne</SelectItem>
                <SelectItem value={TaskPriority.low}>Faible</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Task Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-48 rounded-2xl" />)}
          </div>
        ) : filteredTasks.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredTasks.map(task => (
              <TaskCard key={task.id} task={task} onEdit={handleEdit} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-card rounded-2xl border border-dashed border-border">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-muted mb-4">
              <Search className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-display font-semibold mb-2">Aucune tâche trouvée</h3>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              Modifiez vos filtres ou créez une nouvelle tâche pour commencer.
            </p>
            <Button onClick={() => { setSelectedTask(null); setIsModalOpen(true); }} variant="outline" className="rounded-xl">
              Créer une tâche
            </Button>
          </div>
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
