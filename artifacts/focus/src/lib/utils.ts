import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { TaskQuadrant } from "@workspace/api-client-react";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function determineQuadrant(isUrgent: boolean, isImportant: boolean): TaskQuadrant {
  if (isUrgent && isImportant) return TaskQuadrant.urgent_important;
  if (!isUrgent && isImportant) return TaskQuadrant.important_not_urgent;
  if (isUrgent && !isImportant) return TaskQuadrant.urgent_not_important;
  return TaskQuadrant.neither;
}

export function getQuadrantLabel(quadrant: TaskQuadrant): string {
  switch (quadrant) {
    case TaskQuadrant.urgent_important: return "Faites-le maintenant";
    case TaskQuadrant.important_not_urgent: return "Planifiez-le";
    case TaskQuadrant.urgent_not_important: return "Déléguez-le";
    case TaskQuadrant.neither: return "Éliminez-le";
    default: return "Inconnu";
  }
}

export function getPriorityLabel(priority: string): string {
  switch (priority) {
    case 'high': return 'Haute';
    case 'medium': return 'Moyenne';
    case 'low': return 'Faible';
    default: return priority;
  }
}

export function getStatusLabel(status: string): string {
  switch (status) {
    case 'todo': return 'À faire';
    case 'in_progress': return 'En cours';
    case 'done': return 'Terminé';
    default: return status;
  }
}
