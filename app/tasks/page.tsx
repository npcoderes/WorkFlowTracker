'use client';

import { useMemo, useState } from 'react';
import { AppShell } from '@/components/layout/app-shell';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { useAppStore } from '@/store/use-app-store';

export default function TasksPage() {
  const { tasks, projects, updateTask } = useAppStore();
  const [projectFilter, setProjectFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() =>
    tasks.filter((task) =>
      (projectFilter === 'all' || task.projectId === projectFilter) &&
      (statusFilter === 'all' || task.status === statusFilter) &&
      task.title.toLowerCase().includes(query.toLowerCase()),
    ), [tasks, projectFilter, statusFilter, query]);

  return (
    <AppShell>
      <Card>
        <h2 className="mb-3 font-semibold">Tasks</h2>
        <div className="mb-4 grid gap-2 md:grid-cols-4">
          <Input placeholder="Search tasks" value={query} onChange={(e) => setQuery(e.target.value)} />
          <Select value={projectFilter} onChange={(e) => setProjectFilter(e.target.value)}>
            <option value="all">All projects</option>
            {projects.map((project) => <option key={project.id} value={project.id}>{project.title}</option>)}
          </Select>
          <Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="all">All status</option>
            <option value="todo">todo</option>
            <option value="in-progress">in progress</option>
            <option value="blocked">blocked</option>
            <option value="completed">completed</option>
          </Select>
        </div>

        <div className="space-y-2">
          {filtered.map((task) => (
            <article key={task.id} className="rounded-lg border p-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-medium">{task.title}</p>
                  <p className="text-xs text-slate-500">{projects.find((p) => p.id === task.projectId)?.title} · {task.priority}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Select value={task.status} onChange={(e) => updateTask(task.id, { status: e.target.value as never })}>
                    <option value="todo">todo</option>
                    <option value="in-progress">in progress</option>
                    <option value="blocked">blocked</option>
                    <option value="completed">completed</option>
                  </Select>
                  <Button variant="secondary" onClick={() => updateTask(task.id, { status: 'completed' })}>Done</Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Card>
    </AppShell>
  );
}
