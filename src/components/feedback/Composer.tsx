'use client';
// Redactor de comentarios (solo texto).
import { useState } from 'react';
type P = { placeholder?: string; label?: string; initial?: string; rows?: number; autoFocus?: boolean; onSubmit: (body: string) => Promise<void>; onCancel?: () => void };
export function Composer({ placeholder = 'Escribí tu comentario…', label = 'Enviar', initial = '', rows = 3, autoFocus, onSubmit, onCancel }: P) {
  const [val, setVal] = useState(initial); const [busy, setBusy] = useState(false); const [msg, setMsg] = useState('');
  const submit = async (e: React.FormEvent) => { e.preventDefault(); const body = val.trim(); if (busy || !body) return; setBusy(true); setMsg('');
    try { await onSubmit(body); setVal(''); } catch { setMsg('No se pudo enviar. Reintentá.'); } finally { setBusy(false); } };
  return (
    <form className="fbk-cmp" onSubmit={submit}>
      <textarea name="body" required maxLength={2000} rows={rows} placeholder={placeholder} autoFocus={autoFocus} aria-label="Comentario" value={val} onChange={(e) => setVal(e.target.value)} />
      {msg && <p className="fbk-err" role="alert">{msg}</p>}
      <div className="fbk-row"><button className="fbk-b pri" disabled={busy}>{busy ? 'Enviando…' : label}</button>{onCancel && <button type="button" className="fbk-b" onClick={onCancel}>Cancelar</button>}</div>
    </form>
  );
}
