'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { seedActivities, seedBugs, seedNotes, seedProjects, seedTasks } from '@/lib/seed';
import { uid } from '@/lib/utils';
import { Activity, Bug, Note, Project, Task } from '@/lib/types';

type NewProject = Omit<Project, 'id' | 'createdAt' | 'updatedAt'>;
type NewTask = Omit<Task, 'id' | 'createdAt' | 'updatedAt' | 'completedAt'>;
type NewBug = Omit<Bug, 'id' | 'createdAt' | 'updatedAt' | 'resolvedAt'>;
type NewNote = Omit<Note, 'id' | 'createdAt' | 'updatedAt'>;

interface AppState {
  projects: Project[];
  tasks: Task[];
  bugs: Bug[];
  notes: Note[];
  activities: Activity[];
  darkMode: boolean;
  hydrated: boolean;
  setHydrated: (hydrated: boolean) => void;
  toggleDarkMode: () => void;
  addProject: (project: NewProject) => void;
  updateProject: (id: string, updates: Partial<Project>) => void;
  deleteProject: (id: string) => void;
  addTask: (task: NewTask) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  addBug: (bug: NewBug) => void;
  updateBug: (id: string, updates: Partial<Bug>) => void;
  addNote: (note: NewNote) => void;
  updateNote: (id: string, updates: Partial<Note>) => void;
}

const logActivity = (
  activities: Activity[],
  payload: Omit<Activity, 'id' | 'createdAt'>,
) => [
  { id: uid(), createdAt: new Date().toISOString(), ...payload },
  ...activities,
].slice(0, 150);

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      projects: seedProjects,
      tasks: seedTasks,
      bugs: seedBugs,
      notes: seedNotes,
      activities: seedActivities,
      darkMode: true,
      hydrated: false,
      setHydrated: (hydrated) => set({ hydrated }),
      toggleDarkMode: () => set((s) => ({ darkMode: !s.darkMode })),
      addProject: (project) =>
        set((s) => {
          const record = {
            ...project,
            id: uid(),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          };
          return {
            projects: [record, ...s.projects],
            activities: logActivity(s.activities, {
              entityType: 'project',
              entityId: record.id,
              projectId: record.id,
              action: 'created',
              details: `Project “${record.title}” created.`,
            }),
          };
        }),
      updateProject: (id, updates) =>
        set((s) => ({
          projects: s.projects.map((project) =>
            project.id === id
              ? { ...project, ...updates, updatedAt: new Date().toISOString() }
              : project,
          ),
        })),
      deleteProject: (id) =>
        set((s) => ({
          projects: s.projects.filter((p) => p.id !== id),
          tasks: s.tasks.filter((t) => t.projectId !== id),
          bugs: s.bugs.filter((b) => b.projectId !== id),
          notes: s.notes.filter((n) => n.projectId !== id),
        })),
      addTask: (task) =>
        set((s) => {
          const record: Task = {
            ...task,
            id: uid(),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          };
          return {
            tasks: [record, ...s.tasks],
            activities: logActivity(s.activities, {
              entityType: 'task',
              entityId: record.id,
              projectId: record.projectId,
              action: 'created',
              details: `Task “${record.title}” created.`,
            }),
          };
        }),
      updateTask: (id, updates) =>
        set((s) => {
          const task = s.tasks.find((item) => item.id === id);
          const completedAt =
            updates.status === 'completed' ? new Date().toISOString() : undefined;
          return {
            tasks: s.tasks.map((item) =>
              item.id === id
                ? {
                    ...item,
                    ...updates,
                    completedAt: completedAt ?? item.completedAt,
                    updatedAt: new Date().toISOString(),
                  }
                : item,
            ),
            activities: task
              ? logActivity(s.activities, {
                  entityType: 'task',
                  entityId: id,
                  projectId: task.projectId,
                  action: 'updated',
                  details: `Task “${task.title}” updated.`,
                })
              : s.activities,
          };
        }),
      addBug: (bug) =>
        set((s) => {
          const record: Bug = {
            ...bug,
            id: uid(),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          };
          return {
            bugs: [record, ...s.bugs],
            activities: logActivity(s.activities, {
              entityType: 'bug',
              entityId: record.id,
              projectId: record.projectId,
              action: 'created',
              details: `Bug “${record.title}” logged.`,
            }),
          };
        }),
      updateBug: (id, updates) =>
        set((s) => {
          const bug = s.bugs.find((item) => item.id === id);
          const resolvedAt = updates.status === 'fixed' ? new Date().toISOString() : undefined;
          return {
            bugs: s.bugs.map((item) =>
              item.id === id
                ? { ...item, ...updates, resolvedAt: resolvedAt ?? item.resolvedAt, updatedAt: new Date().toISOString() }
                : item,
            ),
            activities: bug
              ? logActivity(s.activities, {
                  entityType: 'bug',
                  entityId: id,
                  projectId: bug.projectId,
                  action: 'updated',
                  details: `Bug “${bug.title}” updated.`,
                })
              : s.activities,
          };
        }),
      addNote: (note) =>
        set((s) => {
          const record: Note = {
            ...note,
            id: uid(),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          };
          return {
            notes: [record, ...s.notes],
            activities: logActivity(s.activities, {
              entityType: 'note',
              entityId: record.id,
              projectId: record.projectId,
              action: 'created',
              details: `Note “${record.title}” added.`,
            }),
          };
        }),
      updateNote: (id, updates) =>
        set((s) => ({
          notes: s.notes.map((item) =>
            item.id === id ? { ...item, ...updates, updatedAt: new Date().toISOString() } : item,
          ),
        })),
    }),
    {
      name: 'projectbrain-v1',
      onRehydrateStorage: () => (state) => {
        state?.setHydrated(true);
      },
    },
  ),
);
