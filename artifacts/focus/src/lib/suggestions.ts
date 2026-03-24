export type SuggestionType = "warning" | "info" | "success" | "tip";

export interface TaskPreset {
  isUrgent: boolean;
  isImportant: boolean;
  label: string;
}

export interface Suggestion {
  id: string;
  type: SuggestionType;
  title: string;
  description: string;
  action?: {
    label: string;
    preset: TaskPreset;
  };
}

interface Stats {
  totalTasks: number;
  completedTasks: number;
  todoTasks: number;
  inProgressTasks: number;
  completionRate: number;
  tasksByQuadrant: {
    urgent_important: number;
    important_not_urgent: number;
    urgent_not_important: number;
    neither: number;
  };
}

export function generateSuggestions(stats: Stats): Suggestion[] {
  const suggestions: Suggestion[] = [];
  const { totalTasks, completionRate, tasksByQuadrant, todoTasks, inProgressTasks } = stats;
  const active = totalTasks - stats.completedTasks;

  const q1 = tasksByQuadrant.urgent_important;
  const q2 = tasksByQuadrant.important_not_urgent;
  const q3 = tasksByQuadrant.urgent_not_important;
  const q4 = tasksByQuadrant.neither;

  // No tasks at all
  if (totalTasks === 0) {
    suggestions.push({
      id: "no-tasks",
      type: "tip",
      title: "Commencez par définir vos priorités",
      description: "Ajoutez vos premières tâches et classez-les dans la matrice d'Eisenhower pour organiser votre journée efficacement.",
      action: {
        label: "Ajouter une tâche importante",
        preset: { isUrgent: false, isImportant: true, label: "Q2 — Planifier" },
      },
    });
    return suggestions;
  }

  // Crisis mode: too many Q1 tasks
  if (active > 0 && q1 / active >= 0.6) {
    suggestions.push({
      id: "crisis-mode",
      type: "warning",
      title: "Mode urgence détecté",
      description: `${q1} de vos tâches actives sont urgentes et importantes. Cela indique un manque de planification en amont. Essayez d'anticiper davantage.`,
      action: {
        label: "Planifier une tâche stratégique",
        preset: { isUrgent: false, isImportant: true, label: "Q2 — Planifier" },
      },
    });
  }

  // Q2 is empty — no strategic planning
  if (q2 === 0 && totalTasks >= 2) {
    suggestions.push({
      id: "no-planning",
      type: "info",
      title: "Aucune tâche stratégique planifiée",
      description: "Le quadrant Q2 (Important, non urgent) est vide. C'est ici que se trouvent vos objectifs à long terme. Planifiez dès maintenant pour éviter les crises futures.",
      action: {
        label: "Ajouter une tâche Q2",
        preset: { isUrgent: false, isImportant: true, label: "Q2 — Planifier" },
      },
    });
  }

  // Too many Q4 tasks (neither urgent nor important)
  if (active > 0 && q4 / active >= 0.3) {
    suggestions.push({
      id: "too-many-q4",
      type: "tip",
      title: "Plusieurs tâches à éliminer",
      description: `${q4} tâches ne sont ni urgentes ni importantes. La matrice d'Eisenhower recommande de les éliminer pour libérer de l'énergie mentale.`,
    });
  }

  // Q3 heavy — too much delegation needed
  if (active > 0 && q3 / active >= 0.4) {
    suggestions.push({
      id: "too-many-q3",
      type: "tip",
      title: "Trop de tâches à déléguer",
      description: `${q3} tâches sont urgentes mais pas importantes. Si possible, déléguez-les pour vous concentrer sur ce qui compte vraiment.`,
      action: {
        label: "Ajouter une tâche importante",
        preset: { isUrgent: false, isImportant: true, label: "Q2 — Planifier" },
      },
    });
  }

  // Low completion rate with enough tasks
  if (totalTasks >= 5 && completionRate < 25) {
    suggestions.push({
      id: "low-completion",
      type: "warning",
      title: "Taux de complétion faible",
      description: `Seulement ${Math.round(completionRate)}% de vos tâches sont terminées. Concentrez-vous d'abord sur les tâches Q1 déjà en cours avant d'en ajouter de nouvelles.`,
      action: {
        label: "Voir les tâches urgentes",
        preset: { isUrgent: true, isImportant: true, label: "Q1 — Faire maintenant" },
      },
    });
  }

  // Good balance — Q2 is the largest active quadrant
  if (active >= 3 && q2 >= q1 && q2 >= q3 && q2 > 0) {
    suggestions.push({
      id: "good-balance",
      type: "success",
      title: "Excellente planification !",
      description: "Votre quadrant Q2 est bien rempli. Vous anticipez et planifiez correctement — c'est la clé d'une productivité durable.",
    });
  }

  // Many in-progress tasks stacking up
  if (inProgressTasks >= 4) {
    suggestions.push({
      id: "too-many-in-progress",
      type: "info",
      title: "Trop de tâches en cours simultanément",
      description: `Vous avez ${inProgressTasks} tâches « En cours ». Finissez-en quelques-unes avant d'en démarrer de nouvelles pour rester concentré.`,
    });
  }

  // First task done encouragement
  if (stats.completedTasks === 1 && todoTasks > 0) {
    suggestions.push({
      id: "first-done",
      type: "success",
      title: "Première tâche accomplie !",
      description: "Félicitations pour votre première complétion. Continuez sur cette lancée en attaquant la prochaine tâche prioritaire.",
    });
  }

  // If no suggestions generated and tasks exist, give a generic tip
  if (suggestions.length === 0) {
    suggestions.push({
      id: "keep-going",
      type: "success",
      title: "Bonne organisation",
      description: "Votre matrice est bien équilibrée. Continuez à alimenter le quadrant Q2 pour maintenir une productivité sereine et durable.",
      action: {
        label: "Ajouter une tâche stratégique",
        preset: { isUrgent: false, isImportant: true, label: "Q2 — Planifier" },
      },
    });
  }

  return suggestions.slice(0, 3);
}
