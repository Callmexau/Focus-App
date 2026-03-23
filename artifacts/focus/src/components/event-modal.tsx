import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CalendarEvent, CreateCalendarEvent, useCreateEvent, useUpdateEvent, getGetEventsQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  title: z.string().min(1, "Le titre est requis"),
  description: z.string().optional().nullable(),
  startDate: z.string().min(1, "Date de début requise"),
  startTime: z.string().optional(),
  endDate: z.string().min(1, "Date de fin requise"),
  endTime: z.string().optional(),
  allDay: z.boolean(),
  color: z.string().optional().nullable(),
});

type FormValues = z.infer<typeof formSchema>;

interface EventModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  event?: CalendarEvent | null;
  selectedDate?: Date | null;
}

export function EventModal({ open, onOpenChange, event, selectedDate }: EventModalProps) {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  
  const createMutation = useCreateEvent();
  const updateMutation = useUpdateEvent();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      description: "",
      startDate: "",
      startTime: "09:00",
      endDate: "",
      endTime: "10:00",
      allDay: false,
      color: "#E67E22",
    },
  });

  const allDay = form.watch("allDay");

  useEffect(() => {
    if (open) {
      if (event) {
        const start = new Date(event.startDate);
        const end = new Date(event.endDate);
        
        form.reset({
          title: event.title,
          description: event.description || "",
          startDate: start.toISOString().split('T')[0],
          startTime: start.toTimeString().substring(0, 5),
          endDate: end.toISOString().split('T')[0],
          endTime: end.toTimeString().substring(0, 5),
          allDay: event.allDay,
          color: event.color || "#E67E22",
        });
      } else {
        const dateStr = selectedDate ? selectedDate.toISOString().split('T')[0] : new Date().toISOString().split('T')[0];
        form.reset({
          title: "",
          description: "",
          startDate: dateStr,
          startTime: "09:00",
          endDate: dateStr,
          endTime: "10:00",
          allDay: false,
          color: "#E67E22",
        });
      }
    }
  }, [open, event, selectedDate, form]);

  const onSubmit = (data: FormValues) => {
    // Combine date and time
    const startDateTime = data.allDay 
      ? new Date(`${data.startDate}T00:00:00`).toISOString()
      : new Date(`${data.startDate}T${data.startTime}:00`).toISOString();
      
    const endDateTime = data.allDay 
      ? new Date(`${data.endDate}T23:59:59`).toISOString()
      : new Date(`${data.endDate}T${data.endTime}:00`).toISOString();

    const payload: CreateCalendarEvent = {
      title: data.title,
      description: data.description,
      startDate: startDateTime,
      endDate: endDateTime,
      allDay: data.allDay,
      color: data.color,
    };

    if (event) {
      updateMutation.mutate(
        { id: event.id, data: payload },
        {
          onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: getGetEventsQueryKey() });
            toast({ title: "Événement mis à jour" });
            onOpenChange(false);
          },
          onError: () => toast({ title: "Erreur", variant: "destructive" })
        }
      );
    } else {
      createMutation.mutate(
        { data: payload },
        {
          onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: getGetEventsQueryKey() });
            toast({ title: "Événement créé" });
            onOpenChange(false);
          },
          onError: () => toast({ title: "Erreur", variant: "destructive" })
        }
      );
    }
  };

  const isPending = createMutation.isPending || updateMutation.isPending;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px] rounded-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-display">
            {event ? "Modifier l'événement" : "Nouvel événement"}
          </DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5 mt-2">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Titre</FormLabel>
                  <FormControl>
                    <Input placeholder="Réunion d'équipe..." className="rounded-xl h-11" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="allDay"
              render={({ field }) => (
                <FormItem className="flex flex-row items-center space-x-3 space-y-0 py-2">
                  <FormControl>
                    <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                  </FormControl>
                  <FormLabel className="font-medium cursor-pointer">Toute la journée</FormLabel>
                </FormItem>
              )}
            />

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <FormField
                  control={form.control}
                  name="startDate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Début</FormLabel>
                      <FormControl>
                        <Input type="date" className="rounded-xl h-11" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                {!allDay && (
                  <FormField
                    control={form.control}
                    name="startTime"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <Input type="time" className="rounded-xl h-11" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                )}
              </div>

              <div className="space-y-4">
                <FormField
                  control={form.control}
                  name="endDate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Fin</FormLabel>
                      <FormControl>
                        <Input type="date" className="rounded-xl h-11" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                {!allDay && (
                  <FormField
                    control={form.control}
                    name="endTime"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <Input type="time" className="rounded-xl h-11" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                )}
              </div>
            </div>

            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Textarea className="resize-none rounded-xl" {...field} value={field.value || ""} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="color"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Couleur</FormLabel>
                  <FormControl>
                    <div className="flex gap-2">
                      {["#2C3E50", "#E67E22", "#E74C3C", "#27AE60", "#8E44AD", "#8E44AD"].map((c) => (
                        <div 
                          key={c}
                          onClick={() => field.onChange(c)}
                          className={`w-8 h-8 rounded-full cursor-pointer transition-transform hover:scale-110 flex items-center justify-center ${field.value === c ? 'ring-2 ring-offset-2 ring-primary' : ''}`}
                          style={{ backgroundColor: c }}
                        >
                          {field.value === c && <div className="w-2 h-2 bg-white rounded-full" />}
                        </div>
                      ))}
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <DialogFooter className="pt-4">
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)} className="rounded-xl h-11">
                Annuler
              </Button>
              <Button type="submit" disabled={isPending} className="rounded-xl h-11 bg-accent hover:bg-accent/90 text-white">
                {isPending ? "Enregistrement..." : "Sauvegarder"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
