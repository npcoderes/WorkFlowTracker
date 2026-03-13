'use client';

import { useMemo } from 'react';
import { useParams } from 'next/navigation';
import { AppShell } from '@/components/layout/app-shell';
import { Card } from '@/components/ui/card';
import { useAppStore } from '@/store/use-app-store';

export default function ProjectDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const { projects, tasks, bugs, notes } = useAppStore();

  const data = useMemo(() => {
    const project = projects.find((item) => item.id === id);
    return {
      project,
      tasks: tasks.filter((item) => item.projectId === id),
      bugs: bugs.filter((item) => item.projectId === id),
      notes: notes.filter((item) => item.projectId === id),
    };
  }, [id, projects, tasks, bugs, notes]);

  if (!data.project) {
    return <AppShell><Card>Project not found.</Card></AppShell>;
  }

  return (
    <AppShell>
      <div className="space-y-4">
        <Card>
          <h1 className="text-xl font-semibold">{data.project.title}</h1>
          <p className="mt-1 text-sm text-slate-500">{data.project.description}</p>
          <div className="mt-3 grid gap-2 md:grid-cols-4 text-sm">
            <p>Status: <b>{data.project.status}</b></p>
            <p>Priority: <b>{data.project.priority}</b></p>
            <p>Tasks: <b>{data.tasks.length}</b></p>
            <p>Bugs: <b>{data.bugs.length}</b></p>
          </div>
        </Card>
        <div className="grid gap-4 lg:grid-cols-3">
          <Card><h2 className="mb-2 font-semibold">Tasks</h2>{data.tasks.map((item) => <p key={item.id} className="mb-2 rounded bg-muted p-2 text-sm">{item.title}</p>)}</Card>
          <Card><h2 className="mb-2 font-semibold">Bugs</h2>{data.bugs.map((item) => <p key={item.id} className="mb-2 rounded bg-muted p-2 text-sm">{item.title}</p>)}</Card>
          <Card><h2 className="mb-2 font-semibold">Notes</h2>{data.notes.map((item) => <p key={item.id} className="mb-2 rounded bg-muted p-2 text-sm">{item.title}</p>)}</Card>
        </div>
      </div>
    </AppShell>
  );
}
