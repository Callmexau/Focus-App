import { Task, TaskPriority, TaskStatus, useDeleteTask, getGetTasksQueryKey } from "@workspace/api-client-react";
import { format, parseISO } from "date-fns";
import { fr } from "date-fns/locale";
import { Calendar, Clock, Edit2, Trash2, AlertCircle, CheckCircle2, MoreVertical, LayoutGrid } from "lucide-react";
import { cn, getQuadrantLabel, getPriorityLabel, getStatusLabel } from "@/lib/utils";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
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
  
  const deleteMutation = useDeleteTask({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getGetTasksQueryKey() });
        toast({
          title: "Tâche supprimée",
          description: "La tâche a été supprimée avec succès.",
        });
      }
    }
  });

  const priorityColors = {
    [TaskPriority.high]: "bg-red-100 text-red-700 border-red-200 dark:bg-red-950/50 dark:text-red-400 dark:border-red-900",
    [TaskPriority.medium]: "bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-950/50 dark:text-amber-400 dark:border-amber-900",
    [TaskPriority.low]: "bg-green-100 text-green-700 border-green-200 dark:bg-green-950/50 dark:text-green-400 dark:border-green-900",
  };

  const statusColors = {
    [TaskStatus.todo]: "bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700",
    [TaskStatus.in_progress]: "bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-900/50 dark:text-blue-300 dark:border-blue-800",
    [TaskStatus.done]: "bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-900/50 dark:text-emerald-300 dark:border-emerald-800",
  };

  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && task.status !== TaskStatus.done;

  return (
    <div className={cn(
      "group bg-card rounded-xl p-4 sm:p-5 border border-border shadow-sm hover:shadow-md transition-all duration-200 relative overflow-hidden",
      task.status === TaskStatus.done && "opacity-75",
      className
    )}>
      {/* Progress indicator bar at top */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-muted">
        <div 
          className={cn("h-full transition-all duration-500", task.status === TaskStatus.done ? "bg-emerald-500" : "bg-accent")} 
          style={{ width: `${task.progress}%` }} 
        />
      </div>

      <div className="flex justify-between items-start mb-3 mt-1">
        <div className="flex flex-wrap gap-2">
          <span className={cn("px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider border", priorityColors[task.priority])}>
            {getPriorityLabel(task.priority)}
          </span>
          <span className={cn("px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider border", statusColors[task.status])}>
            {getStatusLabel(task.status)}
          </span>
        </div>
        
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8 -mr-2 -mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <MoreVertical className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-40 rounded-xl">
            <DropdownMenuItem onClick={() => onEdit(task)} className="cursor-pointer">
              <Edit2 className="h-4 w-4 mr-2" /> Modifier
            </DropdownMenuItem>
            <DropdownMenuItem 
              onClick={() => deleteMutation.mutate({ id: task.id })}
              className="cursor-pointer text-destructive focus:text-destructive"
              disabled={deleteMutation.isPending}
            >
              <Trash2 className="h-4 w-4 mr-2" /> Supprimer
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <h3 className={cn(
        "font-display font-semibold text-base mb-1.5 line-clamp-2",
        task.status === TaskStatus.done ? "text-muted-foreground line-through" : "text-foreground"
      )}>
        {task.title}
      </h3>
      
      {!isCompact && task.description && (
        <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
          {task.description}
        </p>
      )}

      <div className="mt-auto pt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-muted-foreground border-t border-border/50">
        <div className="flex items-center space-x-1 font-medium">
          <LayoutGrid className="w-3.5 h-3.5" />
          <span>{getQuadrantLabel(task.quadrant)}</span>
        </div>
        
        {task.dueDate && (
          <div className={cn("flex items-center space-x-1 font-medium", isOverdue ? "text-destructive" : "")}>
            {isOverdue ? <AlertCircle className="w-3.5 h-3.5" /> : <Calendar className="w-3.5 h-3.5" />}
            <span>{format(parseISO(task.dueDate), "d MMM", { locale: fr })}</span>
          </div>
        )}
      </div>
    </div>
  );
}
