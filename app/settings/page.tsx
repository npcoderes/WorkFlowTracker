'use client';

import { Download, Keyboard, Trash2 } from 'lucide-react';
import { AppShell } from '@/components/layout/app-shell';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function SettingsPage() {
  return (
    <AppShell>
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <h2 className="mb-2 font-semibold">Keyboard shortcuts</h2>
          <p className="mb-3 text-sm text-slate-500">Designed for speed. Additional mappings can be added later.</p>
          <div className="space-y-2 text-sm">
            <p><Keyboard className="mr-2 inline h-4 w-4" /> <b>Ctrl + K</b> : focus global search</p>
            <p><Keyboard className="mr-2 inline h-4 w-4" /> <b>Ctrl + Shift + A</b> : quick add modal</p>
          </div>
        </Card>
        <Card>
          <h2 className="mb-2 font-semibold">Data controls</h2>
          <p className="mb-3 text-sm text-slate-500">MVP stores data in browser local storage for instant setup and privacy.</p>
          <div className="flex gap-2">
            <Button variant="secondary"><Download className="mr-1 h-4 w-4" /> Export (soon)</Button>
            <Button variant="ghost"><Trash2 className="mr-1 h-4 w-4" /> Reset (soon)</Button>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
