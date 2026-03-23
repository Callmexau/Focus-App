import { useState } from "react";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { Plus, CheckCircle2, Clock, AlertCircle, ListTodo } from "lucide-react";
import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { TaskModal } from "@/components/task-modal";
import { TaskCard } from "@/components/task-card";
import { useGetStats, useGetTasks, TaskStatus, Task } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { getQuadrantLabel } from "@/lib/utils";

export default function Dashboard() {
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  const { data: stats, isLoading: statsLoading } = useGetStats();
  const { data: recentTasks, isLoading: tasksLoading } = useGetTasks();

  const today = format(new Date(), "EEEE d MMMM yyyy", { locale: fr });
  const greeting = "Bonjour"; // Could be dynamic based on time

  const handleEditTask = (task: Task) => {
    setSelectedTask(task);
    setIsTaskModalOpen(true);
  };

  const pendingTasks = recentTasks?.filter(t => t.status !== TaskStatus.done).slice(0, 5) || [];

  return (
    <Layout 
      title="Tableau de bord" 
      actions={
        <Button 
          onClick={() => { setSelectedTask(null); setIsTaskModalOpen(true); }}
          className="bg-accent hover:bg-accent/90 text-white shadow-lg shadow-accent/20 rounded-xl"
        >
          <Plus className="w-5 h-5 mr-2" /> Nouvelle tâche
        </Button>
      }
    >
      <div className="space-y-8">
        <div className="flex flex-col space-y-2">
          <h2 className="text-3xl font-display font-bold text-foreground">{greeting} !</h2>
          <p className="text-muted-foreground capitalize first-letter:capitalize">{today}</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {statsLoading ? (
            Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-32 rounded-2xl" />)
          ) : (
            <>
              <StatCard title="Total Tâches" value={stats?.totalTasks || 0} icon={ListTodo} color="text-primary" bg="bg-primary/10" />
              <StatCard title="Complétées" value={stats?.completedTasks || 0} icon={CheckCircle2} color="text-emerald-500" bg="bg-emerald-500/10" />
              <StatCard title="En cours" value={stats?.inProgressTasks || 0} icon={Clock} color="text-blue-500" bg="bg-blue-500/10" />
              <StatCard title="À faire" value={stats?.todoTasks || 0} icon={AlertCircle} color="text-amber-500" bg="bg-amber-500/10" />
            </>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content Area - Recent Tasks */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-display font-bold">Tâches récentes</h3>
              <Button variant="link" className="text-accent" onClick={() => window.location.href = '/taches'}>
                Voir tout
              </Button>
            </div>
            
            {tasksLoading ? (
              <div className="space-y-4">
                {Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-32 rounded-xl" />)}
              </div>
            ) : pendingTasks.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {pendingTasks.map(task => (
                  <TaskCard key={task.id} task={task} onEdit={handleEditTask} isCompact />
                ))}
              </div>
            ) : (
              <Card className="border-dashed bg-transparent">
                <CardContent className="flex flex-col items-center justify-center h-48 text-center p-6">
                  <CheckCircle2 className="w-12 h-12 text-emerald-500 mb-4 opacity-50" />
                  <p className="text-lg font-medium">Tout est à jour !</p>
                  <p className="text-sm text-muted-foreground mt-1">Profitez de votre temps libre ou ajoutez une nouvelle tâche.</p>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar Area - Mini Matrix Preview */}
          <div className="space-y-6">
            <h3 className="text-xl font-display font-bold">Aperçu Matrice</h3>
            <Card className="rounded-2xl border-border shadow-sm overflow-hidden">
              <div className="grid grid-cols-2 h-64">
                <MatrixPreviewBox quadrant="urgent_important" count={stats?.tasksByQuadrant.urgent_important || 0} color="bg-red-50 text-red-700" label="Faites-le" />
                <MatrixPreviewBox quadrant="important_not_urgent" count={stats?.tasksByQuadrant.important_not_urgent || 0} color="bg-blue-50 text-blue-700" label="Planifiez" />
                <MatrixPreviewBox quadrant="urgent_not_important" count={stats?.tasksByQuadrant.urgent_not_important || 0} color="bg-amber-50 text-amber-700" label="Déléguez" />
                <MatrixPreviewBox quadrant="neither" count={stats?.tasksByQuadrant.neither || 0} color="bg-gray-50 text-gray-700" label="Éliminez" />
              </div>
              <div className="p-4 bg-muted/30 border-t border-border flex justify-center">
                 <Button variant="outline" size="sm" className="w-full rounded-lg" onClick={() => window.location.href = '/matrice'}>
                   Ouvrir la matrice
                 </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>

      <TaskModal 
        open={isTaskModalOpen} 
        onOpenChange={setIsTaskModalOpen} 
        task={selectedTask}
      />
    </Layout>
  );
}

function StatCard({ title, value, icon: Icon, color, bg }: { title: string, value: number, icon: any, color: string, bg: string }) {
  return (
    <Card className="rounded-2xl border-border shadow-sm hover:shadow-md transition-shadow">
      <CardContent className="p-6 flex items-center space-x-4">
        <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${bg} ${color}`}>
          <Icon className="w-7 h-7" />
        </div>
        <div>
          <p className="text-sm font-medium text-muted-foreground mb-1">{title}</p>
          <h4 className="text-3xl font-display font-bold text-foreground">{value}</h4>
        </div>
      </CardContent>
    </Card>
  );
}

function MatrixPreviewBox({ count, color, label }: { quadrant: string, count: number, color: string, label: string }) {
  return (
    <div className={`flex flex-col items-center justify-center border-[0.5px] border-border/50 p-4 ${color}`}>
      <span className="text-3xl font-display font-bold mb-1">{count}</span>
      <span className="text-xs font-semibold uppercase tracking-wider opacity-80 text-center">{label}</span>
    </div>
  );
}
