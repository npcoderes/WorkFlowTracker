'use client';

import Link from 'next/link';
import { useState } from 'react';
import { AppShell } from '@/components/layout/app-shell';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useAppStore } from '@/store/use-app-store';

export default function ProjectsPage() {
  const { projects, addProject, updateProject } = useAppStore();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  return (
    <AppShell>
      <div className="grid gap-4 xl:grid-cols-[1fr_320px]">
        <Card>
          <h2 className="mb-3 font-semibold">Projects</h2>
          <div className="grid gap-3 md:grid-cols-2">
            {projects.map((project) => (
              <article key={project.id} className="rounded-xl border p-4">
                <div className="mb-2 flex items-center justify-between">
                  <Link href={`/projects/${project.id}`} className="font-semibold hover:underline">{project.title}</Link>
                  <span className="rounded-full px-2 py-1 text-xs" style={{ background: `${project.color}22`, color: project.color }}>{project.status}</span>
                </div>
                <p className="mb-3 text-sm text-slate-500">{project.description}</p>
                <div className="flex items-center gap-2">
                  <Select value={project.status} onChange={(e) => updateProject(project.id, { status: e.target.value as never })}>
                    <option value="active">active</option>
                    <option value="on-hold">on hold</option>
                    <option value="completed">completed</option>
                    <option value="archived">archived</option>
                  </Select>
                </div>
              </article>
            ))}
          </div>
        </Card>

        <Card>
          <h3 className="mb-3 font-semibold">New project</h3>
          <div className="space-y-2">
            <Input placeholder="Project title" value={title} onChange={(e) => setTitle(e.target.value)} />
            <Textarea rows={4} placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
            <Button
              className="w-full"
              onClick={() => {
                if (!title.trim()) return;
                addProject({
                  title,
                  description,
                  color: '#14B8A6',
                  icon: 'FolderKanban',
                  status: 'active',
                  priority: 'medium',
                  pinned: false,
                });
                setTitle('');
                setDescription('');
              }}
            >
              Create project
            </Button>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
