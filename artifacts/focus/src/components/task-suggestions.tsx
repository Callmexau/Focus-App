import { useState } from "react";
import { Lightbulb, AlertTriangle, CheckCircle2, Info, ChevronDown, ChevronUp, Plus, Sparkles } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { type Suggestion, type SuggestionType, type TaskPreset } from "@/lib/suggestions";

interface TaskSuggestionsProps {
  suggestions: Suggestion[];
  onCreateTask: (preset: TaskPreset) => void;
}

const typeConfig: Record<SuggestionType, { icon: typeof Lightbulb; bg: string; border: string; iconColor: string; badge: string }> = {
  warning: {
    icon: AlertTriangle,
    bg: "bg-red-50 dark:bg-red-950/20",
    border: "border-red-200 dark:border-red-900/50",
    iconColor: "text-red-500",
    badge: "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400",
  },
  info: {
    icon: Info,
    bg: "bg-blue-50 dark:bg-blue-950/20",
    border: "border-blue-200 dark:border-blue-900/50",
    iconColor: "text-blue-500",
    badge: "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400",
  },
  success: {
    icon: CheckCircle2,
    bg: "bg-emerald-50 dark:bg-emerald-950/20",
    border: "border-emerald-200 dark:border-emerald-900/50",
    iconColor: "text-emerald-500",
    badge: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400",
  },
  tip: {
    icon: Lightbulb,
    bg: "bg-amber-50 dark:bg-amber-950/20",
    border: "border-amber-200 dark:border-amber-900/50",
    iconColor: "text-amber-500",
    badge: "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400",
  },
};

const typeLabel: Record<SuggestionType, string> = {
  warning: "Attention",
  info: "Conseil",
  success: "Bravo",
  tip: "Astuce",
};

function SuggestionCard({ suggestion, onCreateTask }: { suggestion: Suggestion; onCreateTask: (preset: TaskPreset) => void }) {
  const cfg = typeConfig[suggestion.type];
  const Icon = cfg.icon;

  return (
    <div className={cn("rounded-xl border p-4 flex items-start gap-3 transition-all duration-200", cfg.bg, cfg.border)}>
      <div className={cn("mt-0.5 flex-shrink-0", cfg.iconColor)}>
        <Icon className="w-4.5 h-4.5 w-5 h-5" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1 flex-wrap">
          <span className={cn("text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full", cfg.badge)}>
            {typeLabel[suggestion.type]}
          </span>
          <p className="text-sm font-semibold text-foreground">{suggestion.title}</p>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed">{suggestion.description}</p>
        {suggestion.action && (
          <Button
            size="sm"
            variant="outline"
            className="mt-3 h-8 text-xs rounded-lg gap-1.5 border-current"
            onClick={() => onCreateTask(suggestion.action!.preset)}
          >
            <Plus className="w-3.5 h-3.5" />
            {suggestion.action.label}
          </Button>
        )}
      </div>
    </div>
  );
}

export function TaskSuggestions({ suggestions, onCreateTask }: TaskSuggestionsProps) {
  const [collapsed, setCollapsed] = useState(false);

  if (suggestions.length === 0) return null;

  return (
    <Card className="rounded-2xl border-border shadow-sm">
      <CardHeader className="pb-3 cursor-pointer select-none" onClick={() => setCollapsed((c) => !c)}>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-base font-display">
            <Sparkles className="w-4 h-4 text-accent" />
            Suggestions intelligentes
          </CardTitle>
          <button className="text-muted-foreground hover:text-foreground transition-colors p-1 rounded-lg hover:bg-muted">
            {collapsed ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
          </button>
        </div>
        {!collapsed && (
          <p className="text-xs text-muted-foreground mt-0.5">
            Basées sur votre matrice d'Eisenhower actuelle
          </p>
        )}
      </CardHeader>

      {!collapsed && (
        <CardContent className="pt-0 space-y-3">
          {suggestions.map((s) => (
            <SuggestionCard key={s.id} suggestion={s} onCreateTask={onCreateTask} />
          ))}
        </CardContent>
      )}
    </Card>
  );
}
