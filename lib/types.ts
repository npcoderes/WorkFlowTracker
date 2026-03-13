export type ProjectStatus = 'active' | 'on-hold' | 'completed' | 'archived';
export type TaskStatus = 'todo' | 'in-progress' | 'blocked' | 'completed';
export type BugStatus = 'open' | 'investigating' | 'fixed';
export type Priority = 'low' | 'medium' | 'high' | 'critical';

export interface Project {
  id: string;
  title: string;
  description: string;
  color: string;
  icon: string;
  status: ProjectStatus;
  priority: Priority;
  pinned: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Task {
  id: string;
  projectId: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: Priority;
  dueDate?: string;
  tags: string[];
  linkedBugId?: string;
  linkedNoteId?: string;
  createdAt: string;
  updatedAt: string;
  completedAt?: string;
}

export interface Bug {
  id: string;
  projectId: string;
  title: string;
  description: string;
  severity: Priority;
  status: BugStatus;
  rootCause?: string;
  resolution?: string;
  relatedTaskId?: string;
  createdAt: string;
  resolvedAt?: string;
  updatedAt: string;
}

export interface Note {
  id: string;
  projectId: string;
  title: string;
  content: string;
  pinned: boolean;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export type ActivityEntity = 'project' | 'task' | 'bug' | 'note';

export interface Activity {
  id: string;
  entityType: ActivityEntity;
  entityId: string;
  projectId?: string;
  action: string;
  details: string;
  createdAt: string;
}
