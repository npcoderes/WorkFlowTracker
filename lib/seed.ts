import { subDays } from 'date-fns';
import { Activity, Bug, Note, Project, Task } from './types';

const iso = (days: number) => subDays(new Date(), days).toISOString();

export const seedProjects: Project[] = [
  {
    id: 'proj-1',
    title: 'CRM Revamp',
    description: 'Internal CRM usability and report reliability improvements.',
    color: '#0EA5E9',
    icon: 'Briefcase',
    status: 'active',
    priority: 'high',
    pinned: true,
    createdAt: iso(35),
    updatedAt: iso(1),
  },
  {
    id: 'proj-2',
    title: 'Billing Automation',
    description: 'Reduce manual effort in reconciliation and invoice validation.',
    color: '#8B5CF6',
    icon: 'Wallet',
    status: 'on-hold',
    priority: 'medium',
    pinned: false,
    createdAt: iso(28),
    updatedAt: iso(4),
  },
];

export const seedTasks: Task[] = [
  {
    id: 'task-1',
    projectId: 'proj-1',
    title: 'Finalize lead import mapping',
    description: 'Validate all source fields and handle null owner fallback.',
    status: 'in-progress',
    priority: 'high',
    dueDate: iso(-2),
    tags: ['integration', 'data'],
    createdAt: iso(5),
    updatedAt: iso(1),
  },
  {
    id: 'task-2',
    projectId: 'proj-1',
    title: 'Prepare weekly release notes',
    description: 'Capture fixes, blockers and customer impact.',
    status: 'completed',
    priority: 'medium',
    dueDate: iso(2),
    tags: ['docs'],
    createdAt: iso(7),
    updatedAt: iso(0),
    completedAt: iso(0),
  },
];

export const seedBugs: Bug[] = [
  {
    id: 'bug-1',
    projectId: 'proj-1',
    title: 'Activity feed time zone mismatch',
    description: 'Entries appear one day behind for APAC users.',
    severity: 'high',
    status: 'fixed',
    rootCause: 'UTC conversion happened after day bucket grouping.',
    resolution: 'Normalize to user timezone before grouping timeline records.',
    relatedTaskId: 'task-2',
    createdAt: iso(6),
    resolvedAt: iso(1),
    updatedAt: iso(1),
  },
];

export const seedNotes: Note[] = [
  {
    id: 'note-1',
    projectId: 'proj-1',
    title: 'Deployment checklist',
    content:
      '- verify migration lock\n- smoke test lead import\n- monitor queue lag for 20 mins',
    pinned: true,
    tags: ['release', 'checklist'],
    createdAt: iso(3),
    updatedAt: iso(1),
  },
  {
    id: 'note-2',
    projectId: 'proj-2',
    title: 'Finance sync reminder',
    content: 'Need decision on tax rounding policy before resuming sprint.',
    pinned: false,
    tags: ['meeting'],
    createdAt: iso(4),
    updatedAt: iso(2),
  },
];

export const seedActivities: Activity[] = [
  {
    id: 'act-1',
    entityType: 'task',
    entityId: 'task-1',
    projectId: 'proj-1',
    action: 'status_changed',
    details: 'Task moved to In Progress',
    createdAt: iso(1),
  },
  {
    id: 'act-2',
    entityType: 'bug',
    entityId: 'bug-1',
    projectId: 'proj-1',
    action: 'resolved',
    details: 'Bug fixed with timezone normalization update.',
    createdAt: iso(1),
  },
  {
    id: 'act-3',
    entityType: 'note',
    entityId: 'note-1',
    projectId: 'proj-1',
    action: 'updated',
    details: 'Deployment checklist updated.',
    createdAt: iso(1),
  },
];
