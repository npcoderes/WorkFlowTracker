'use client';

import { useMemo, useState } from 'react';
import { Pin } from 'lucide-react';
import { AppShell } from '@/components/layout/app-shell';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useAppStore } from '@/store/use-app-store';

export default function NotesPage() {
  const { notes, projects, addNote, updateNote } = useAppStore();
  const [query, setQuery] = useState('');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [projectId, setProjectId] = useState(projects[0]?.id ?? '');

  const filtered = useMemo(() => notes.filter((n) => `${n.title} ${n.content}`.toLowerCase().includes(query.toLowerCase())), [notes, query]);

  return (
    <AppShell>
      <div className="grid gap-4 xl:grid-cols-[1fr_340px]">
        <Card>
          <h2 className="mb-3 font-semibold">Notes & key points</h2>
          <Input placeholder="Search notes" className="mb-3" value={query} onChange={(e) => setQuery(e.target.value)} />
          <div className="space-y-2">
            {filtered.map((note) => (
              <article key={note.id} className="rounded-lg border p-3">
                <div className="mb-1 flex items-center justify-between">
                  <p className="font-medium">{note.title}</p>
                  <button onClick={() => updateNote(note.id, { pinned: !note.pinned })} className="rounded p-1 hover:bg-muted">
                    <Pin className={`h-4 w-4 ${note.pinned ? 'fill-amber-400 text-amber-400' : 'text-slate-400'}`} />
                  </button>
                </div>
                <pre className="whitespace-pre-wrap text-xs text-slate-500">{note.content}</pre>
              </article>
            ))}
          </div>
        </Card>
        <Card>
          <h3 className="mb-3 font-semibold">Add note</h3>
          <div className="space-y-2">
            <Input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
            <Select value={projectId} onChange={(e) => setProjectId(e.target.value)}>
              {projects.map((project) => <option value={project.id} key={project.id}>{project.title}</option>)}
            </Select>
            <Textarea rows={7} placeholder="Meeting points, reminders, commands..." value={content} onChange={(e) => setContent(e.target.value)} />
            <Button className="w-full" onClick={() => {
              if (!title || !projectId) return;
              addNote({ title, content, projectId, tags: [], pinned: false });
              setTitle(''); setContent('');
            }}>Save note</Button>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
