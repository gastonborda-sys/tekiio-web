'use client';
import { useActionState } from 'react';
type Action = (prev: string | null, f: FormData) => Promise<string | null>;
export function AuthForm({ action, fields, submit, remember, okText, children }: { action: Action; fields: { name: string; label: string; type: string; auto?: string }[]; submit: string; remember?: boolean; okText?: string; children?: React.ReactNode }) {
  const [msg, run, pending] = useActionState(action, null);
  return (
    <form action={run} className="adm-card" style={{ display: 'grid', gap: 14 }}>
      {fields.map((f) => (<label key={f.name}>{f.label}<input name={f.name} type={f.type} autoComplete={f.auto} required /></label>))}
      {remember && <label className="chk"><input type="checkbox" name="remember" defaultChecked /> Mantener sesión iniciada</label>}
      {msg === 'ok' ? <p className="okm" role="status">{okText}</p> : msg ? <p className="err" role="alert">{msg}</p> : null}
      <button className="btn" disabled={pending}>{pending ? 'Un momento…' : submit}</button>
      {children}
    </form>
  );
}
