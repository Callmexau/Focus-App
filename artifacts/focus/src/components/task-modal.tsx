import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Task, TaskPriority, TaskStatus, CreateTask, UpdateTask, useCreateTask, useUpdateTask, getGetTasksQueryKey, getGetStatsQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { useToast } from "@/hooks/use-toast";
import { determineQuadrant, getQuadrantLabel } from "@/lib/utils";

const formSchema = z.object({
  title: z.string().min(1, "Le titre est requis"),
  description: z.string().optional().nullable(),
  status: z.nativeEnum(TaskStatus),
  priority: z.nativeEnum(TaskPriority),
  isUrgent: z.boolean(),
  isImportant: z.boolean(),
  progress: z.number().min(0).max(100),
  dueDate: z.string().optional().nullable(),
});

type FormValues = z.infer<typeof formSchema>;

interface TaskModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  task?: Task | null;
}

export function TaskModal({ open, onOpenChange, task }: TaskModalProps) {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  
  const createMutation = useCreateTask();
  const updateMutation = useUpdateTask();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      description: "",
      status: TaskStatus.todo,
      priority: TaskPriority.medium,
      isUrgent: false,
      isImportant: true,
      progress: 0,
      dueDate: "",
    },
  });

  // Watch for quadrant calculation
  const isUrgent = form.watch("isUrgent");
  const isImportant = form.watch("isImportant");
  const currentQuadrant = determineQuadrant(isUrgent, isImportant);

  useEffect(() => {
    if (open) {
      if (task) {
        form.reset({
          title: task.title,
          description: task.description || "",
          status: task.status,
          priority: task.priority,
          isUrgent: task.isUrgent,
          isImportant: task.isImportant,
          progress: task.progress,
          dueDate: task.dueDate ? task.dueDate.split('T')[0] : "",
        });
      } else {
        form.reset({
          title: "",
          description: "",
          status: TaskStatus.todo,
          priority: TaskPriority.medium,
          isUrgent: false,
          isImportant: true,
          progress: 0,
          dueDate: "",
        });
      }
    }
  }, [open, task, form]);

  const onSubmit = (data: FormValues) => {
    const payload = {
      ...data,
      dueDate: data.dueDate ? new Date(data.dueDate).toISOString() : null,
    };

    if (task) {
      updateMutation.mutate(
        { id: task.id, data: payload as UpdateTask },
        {
          onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: getGetTasksQueryKey() });
            queryClient.invalidateQueries({ queryKey: getGetStatsQueryKey() });
            toast({ title: "Tâche mise à jour" });
            onOpenChange(false);
          },
          onError: () => {
            toast({ title: "Erreur", description: "Impossible de mettre à jour la tâche", variant: "destructive" });
          }
        }
      );
    } else {
      createMutation.mutate(
        { data: payload as CreateTask },
        {
          onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: getGetTasksQueryKey() });
            queryClient.invalidateQueries({ queryKey: getGetStatsQueryKey() });
            toast({ title: "Tâche créée" });
            onOpenChange(false);
          },
          onError: () => {
            toast({ title: "Erreur", description: "Impossible de créer la tâche", variant: "destructive" });
          }
        }
      );
    }
  };

  const isPending = createMutation.isPending || updateMutation.isPending;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] rounded-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-display">
            {task ? "Modifier la tâche" : "Nouvelle tâche"}
          </DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 mt-4">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-semibold">Titre</FormLabel>
                  <FormControl>
                    <Input placeholder="Que devez-vous accomplir ?" className="h-12 text-lg rounded-xl" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="Détails supplémentaires..." 
                      className="resize-none min-h-[100px] rounded-xl" 
                      {...field} 
                      value={field.value || ""}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="status"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Statut</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger className="h-11 rounded-xl">
                          <SelectValue placeholder="Sélectionner" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value={TaskStatus.todo}>À faire</SelectItem>
                        <SelectItem value={TaskStatus.in_progress}>En cours</SelectItem>
                        <SelectItem value={TaskStatus.done}>Terminé</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="priority"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Priorité</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger className="h-11 rounded-xl">
                          <SelectValue placeholder="Sélectionner" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value={TaskPriority.low}>Faible</SelectItem>
                        <SelectItem value={TaskPriority.medium}>Moyenne</SelectItem>
                        <SelectItem value={TaskPriority.high}>Haute</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="bg-secondary/50 rounded-xl p-5 border border-border">
              <h4 className="font-semibold mb-4 text-sm text-foreground uppercase tracking-wider">Matrice d'Eisenhower</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="isUrgent"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0 bg-background p-4 rounded-lg border border-border shadow-sm">
                      <FormControl>
                        <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                      </FormControl>
                      <div className="space-y-1 leading-none">
                        <FormLabel className="cursor-pointer">Urgente</FormLabel>
                        <FormDescription>Doit être fait immédiatement</FormDescription>
                      </div>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="isImportant"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0 bg-background p-4 rounded-lg border border-border shadow-sm">
                      <FormControl>
                        <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                      </FormControl>
                      <div className="space-y-1 leading-none">
                        <FormLabel className="cursor-pointer">Importante</FormLabel>
                        <FormDescription>Impact à long terme</FormDescription>
                      </div>
                    </FormItem>
                  )}
                />
              </div>
              <div className="mt-4 flex items-center justify-between bg-primary/5 p-3 rounded-lg border border-primary/10">
                <span className="text-sm font-medium text-muted-foreground">Quadrant attribué :</span>
                <span className="font-bold text-primary">{getQuadrantLabel(currentQuadrant)}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="dueDate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Date d'échéance</FormLabel>
                    <FormControl>
                      <Input type="date" className="h-11 rounded-xl" {...field} value={field.value || ""} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="progress"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="flex justify-between">
                      <span>Progression</span>
                      <span className="text-accent font-bold">{field.value}%</span>
                    </FormLabel>
                    <FormControl>
                      <div className="pt-3 pb-1 px-1">
                        <Slider 
                          value={[field.value]} 
                          onValueChange={(vals) => field.onChange(vals[0])} 
                          max={100} 
                          step={5}
                          className="w-full"
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <DialogFooter className="pt-4">
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)} className="rounded-xl h-11">
                Annuler
              </Button>
              <Button type="submit" disabled={isPending} className="rounded-xl h-11 bg-accent hover:bg-accent/90 text-white shadow-lg shadow-accent/25">
                {isPending ? "Enregistrement..." : task ? "Mettre à jour" : "Créer la tâche"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
