import { Layout } from "@/components/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useGetStats } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend
} from "recharts";
import { format, parseISO } from "date-fns";
import { fr } from "date-fns/locale";

export default function ReportsPage() {
  const { data: stats, isLoading } = useGetStats();

  if (isLoading || !stats) {
    return (
      <Layout title="Rapports & Statistiques">
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Skeleton className="h-32 rounded-2xl" />
            <Skeleton className="h-32 rounded-2xl" />
            <Skeleton className="h-32 rounded-2xl" />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Skeleton className="h-96 rounded-2xl" />
            <Skeleton className="h-96 rounded-2xl" />
          </div>
        </div>
      </Layout>
    );
  }

  // Formatting data for Recharts
  const activityData = stats.recentActivity.map(item => ({
    date: format(parseISO(item.date), 'dd MMM', { locale: fr }),
    Créées: item.created,
    Complétées: item.completed
  }));

  const quadrantData = [
    { name: 'Faites-le', value: stats.tasksByQuadrant.urgent_important, color: '#ef4444' }, // red
    { name: 'Planifiez', value: stats.tasksByQuadrant.important_not_urgent, color: '#3b82f6' }, // blue
    { name: 'Déléguez', value: stats.tasksByQuadrant.urgent_not_important, color: '#f59e0b' }, // amber
    { name: 'Éliminez', value: stats.tasksByQuadrant.neither, color: '#64748b' }, // gray
  ].filter(item => item.value > 0);

  const priorityData = [
    { name: 'Haute', value: stats.tasksByPriority.high, color: '#ef4444' },
    { name: 'Moyenne', value: stats.tasksByPriority.medium, color: '#f59e0b' },
    { name: 'Faible', value: stats.tasksByPriority.low, color: '#10b981' },
  ];

  return (
    <Layout title="Rapports & Statistiques">
      <div className="space-y-8">
        
        {/* KPI Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="rounded-2xl border-0 shadow-sm bg-sidebar text-sidebar-foreground">
            <CardContent className="p-6">
              <p className="text-sm font-medium text-sidebar-foreground/70 mb-2">Taux de complétion global</p>
              <div className="flex items-end space-x-2">
                <span className="text-5xl font-display font-bold text-sidebar-foreground leading-none">{Math.round(stats.completionRate)}%</span>
              </div>
              <div className="mt-4 h-2 w-full bg-white/20 rounded-full overflow-hidden">
                <div className="h-full bg-accent rounded-full transition-all duration-500" style={{ width: `${stats.completionRate}%` }} />
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl border-border shadow-sm">
            <CardContent className="p-6">
              <p className="text-sm font-medium text-muted-foreground mb-2">Tâches totales enregistrées</p>
              <h3 className="text-4xl font-display font-bold text-foreground">{stats.totalTasks}</h3>
              <p className="text-sm text-emerald-500 mt-2 font-medium">
                {stats.completedTasks} complétées
              </p>
            </CardContent>
          </Card>

          <Card className="rounded-2xl border-border shadow-sm">
            <CardContent className="p-6">
              <p className="text-sm font-medium text-muted-foreground mb-2">À faire & En cours</p>
              <h3 className="text-4xl font-display font-bold text-foreground">{stats.todoTasks + stats.inProgressTasks}</h3>
              <p className="text-sm text-accent mt-2 font-medium">
                Nécessitent votre attention
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Charts Row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="rounded-2xl border-border shadow-sm">
            <CardHeader>
              <CardTitle className="font-display">Activité des 7 derniers jours</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={activityData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                    <XAxis dataKey="date" tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} />
                    <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} />
                    <Tooltip 
                      contentStyle={{ borderRadius: '12px', border: '1px solid hsl(var(--border))', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                      cursor={{ fill: 'hsl(var(--muted))' }}
                    />
                    <Legend iconType="circle" wrapperStyle={{ fontSize: '12px' }} />
                    <Bar dataKey="Créées" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} maxBarSize={40} />
                    <Bar dataKey="Complétées" fill="hsl(var(--accent))" radius={[4, 4, 0, 0]} maxBarSize={40} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl border-border shadow-sm">
            <CardHeader>
              <CardTitle className="font-display">Répartition par Quadrant</CardTitle>
            </CardHeader>
            <CardContent className="flex justify-center items-center h-[300px]">
              {quadrantData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={quadrantData}
                      cx="50%"
                      cy="50%"
                      innerRadius={80}
                      outerRadius={110}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {quadrantData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      formatter={(value: number) => [`${value} tâches`, '']}
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                    />
                    <Legend verticalAlign="bottom" height={36} iconType="circle" />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <p className="text-muted-foreground">Pas assez de données pour afficher ce graphique.</p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
}
