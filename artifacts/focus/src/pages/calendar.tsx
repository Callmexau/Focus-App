import { useState } from "react";
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isToday, parseISO, startOfWeek, endOfWeek, addMonths, subMonths } from "date-fns";
import { fr } from "date-fns/locale";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { useGetEvents, useGetTasks, CalendarEvent } from "@workspace/api-client-react";
import { EventModal } from "@/components/event-modal";
import { cn } from "@/lib/utils";

export default function CalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  // Fetch events and tasks (tasks with due dates show on calendar)
  const { data: events = [] } = useGetEvents();
  const { data: tasks = [] } = useGetTasks();

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart, { weekStartsOn: 1 }); // Monday
  const endDate = endOfWeek(monthEnd, { weekStartsOn: 1 });

  const dateFormat = "MMMM yyyy";
  const days = eachDayOfInterval({ start: startDate, end: endDate });

  const nextMonth = () => setCurrentDate(addMonths(currentDate, 1));
  const prevMonth = () => setCurrentDate(subMonths(currentDate, 1));
  const today = () => setCurrentDate(new Date());

  const handleDayClick = (day: Date) => {
    setSelectedDate(day);
    setSelectedEvent(null);
    setIsModalOpen(true);
  };

  const handleEventClick = (e: React.MouseEvent, event: CalendarEvent) => {
    e.stopPropagation();
    setSelectedEvent(event);
    setIsModalOpen(true);
  };

  return (
    <Layout 
      title="Calendrier"
      actions={
        <Button 
          onClick={() => { setSelectedEvent(null); setSelectedDate(new Date()); setIsModalOpen(true); }}
          className="bg-accent hover:bg-accent/90 text-white rounded-xl shadow-lg shadow-accent/20"
        >
          <Plus className="w-5 h-5 mr-2" /> Nouvel événement
        </Button>
      }
    >
      <div className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden flex flex-col h-[calc(100vh-140px)]">
        {/* Calendar Header */}
        <div className="p-4 sm:p-6 border-b border-border flex items-center justify-between bg-card">
          <div className="flex items-center space-x-4">
            <h2 className="text-2xl font-display font-bold capitalize">
              {format(currentDate, dateFormat, { locale: fr })}
            </h2>
            <Button variant="outline" size="sm" onClick={today} className="hidden sm:flex rounded-lg">
              Aujourd'hui
            </Button>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="icon" onClick={prevMonth} className="rounded-xl">
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <Button variant="outline" size="icon" onClick={nextMonth} className="rounded-xl">
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Days of week header */}
        <div className="grid grid-cols-7 border-b border-border bg-muted/50">
          {['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'].map(day => (
            <div key={day} className="py-3 text-center text-sm font-semibold text-muted-foreground uppercase tracking-wider">
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="flex-1 grid grid-cols-7 auto-rows-fr bg-border gap-[1px]">
          {days.map((day, i) => {
            const dayEvents = events.filter(e => {
              const eStart = new Date(e.startDate);
              return eStart.getDate() === day.getDate() && 
                     eStart.getMonth() === day.getMonth() && 
                     eStart.getFullYear() === day.getFullYear();
            });

            const dayTasks = tasks.filter(t => {
              if (!t.dueDate) return false;
              const dDate = new Date(t.dueDate);
              return dDate.getDate() === day.getDate() && 
                     dDate.getMonth() === day.getMonth() && 
                     dDate.getFullYear() === day.getFullYear();
            });

            return (
              <div 
                key={day.toString()} 
                onClick={() => handleDayClick(day)}
                className={cn(
                  "bg-card p-2 sm:p-3 relative flex flex-col transition-colors hover:bg-muted/30 cursor-pointer group",
                  !isSameMonth(day, monthStart) && "text-muted-foreground bg-card/50"
                )}
              >
                <div className="flex justify-between items-start">
                  <span className={cn(
                    "text-sm font-medium w-7 h-7 flex items-center justify-center rounded-full",
                    isToday(day) ? "bg-accent text-white shadow-md shadow-accent/30" : ""
                  )}>
                    {format(day, 'd')}
                  </span>
                  <Plus className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                
                <div className="mt-2 flex-1 overflow-y-auto space-y-1 custom-scrollbar no-scrollbar-on-mobile">
                  {dayEvents.map(event => (
                    <div 
                      key={`evt-${event.id}`}
                      onClick={(e) => handleEventClick(e, event)}
                      className="text-[10px] sm:text-xs px-2 py-1 rounded-md truncate font-medium border text-white shadow-sm"
                      style={{ backgroundColor: event.color || '#E67E22', borderColor: 'rgba(0,0,0,0.1)' }}
                      title={event.title}
                    >
                      {!event.allDay && <span className="opacity-80 mr-1">{format(new Date(event.startDate), "HH:mm")}</span>}
                      {event.title}
                    </div>
                  ))}
                  
                  {dayTasks.map(task => (
                    <div 
                      key={`tsk-${task.id}`}
                      className="text-[10px] sm:text-xs px-2 py-1 rounded-md truncate font-medium bg-secondary text-secondary-foreground border border-border flex items-center"
                      title={task.title}
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mr-1.5 shrink-0" />
                      {task.title}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <EventModal 
        open={isModalOpen} 
        onOpenChange={setIsModalOpen} 
        event={selectedEvent}
        selectedDate={selectedDate}
      />
    </Layout>
  );
}
