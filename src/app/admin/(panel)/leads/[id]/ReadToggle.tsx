'use client';
import { useRouter } from 'next/navigation';
import { useTransition } from 'react';
import { markLead } from '../../../actions';
export function ReadToggle({ id, read }: { id: string; read: boolean }) {
  const r = useRouter(); const [p, t] = useTransition();
  return <button className="btn sec" disabled={p} onClick={() => t(async () => { await markLead(id, !read); r.refresh(); })}>{read ? 'Marcar como no leído' : 'Marcar como leído'}</button>;
}
