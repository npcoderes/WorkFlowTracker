'use client';

import { useState } from 'react';
import { AppShell } from '@/components/layout/app-shell';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { useAppStore } from '@/store/use-app-store';

export default function BugsPage() {
  const { bugs, projects, addBug, updateBug } = useAppStore();
  const [title, setTitle] = useState('');
  const [projectId, setProjectId] = useState(projects[0]?.id ?? '');

  return (
    <AppShell>
      <div className="grid gap-4 xl:grid-cols-[1fr_320px]">
        <Card>
          <h2 className="mb-3 font-semibold">Bug tracker</h2>
          <div className="space-y-2">
            {bugs.map((bug) => (
              <article key={bug.id} className="rounded-lg border p-3">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="font-medium">{bug.title}</p>
                    <p className="text-xs text-slate-500">{projects.find((p) => p.id === bug.projectId)?.title} · severity {bug.severity}</p>
                  </div>
                  <Select value={bug.status} onChange={(e) => updateBug(bug.id, { status: e.target.value as never })}>
                    <option value="open">open</option>
                    <option value="investigating">investigating</option>
                    <option value="fixed">fixed</option>
                  </Select>
                </div>
                {bug.resolution && <p className="mt-2 rounded bg-muted p-2 text-xs">Resolution: {bug.resolution}</p>}
              </article>
            ))}
          </div>
        </Card>
        <Card>
          <h3 className="mb-3 font-semibold">Add bug</h3>
          <div className="space-y-2">
            <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Bug title" />
            <Select value={projectId} onChange={(e) => setProjectId(e.target.value)}>
              {projects.map((project) => <option value={project.id} key={project.id}>{project.title}</option>)}
            </Select>
            <Textarea placeholder="Issue summary" rows={3} />
            <Button className="w-full" onClick={() => {
              if (!title || !projectId) return;
              addBug({ title, projectId, description: title, severity: 'medium', status: 'open' });
              setTitle('');
            }}>Create bug</Button>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
