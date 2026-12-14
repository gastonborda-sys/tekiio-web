'use client';
// Redactor de comentarios: texto + dictado por voz (Web Speech) + audio grabado (MediaRecorder).
import { useEffect, useRef, useState } from 'react';
type SRes = { isFinal: boolean; 0: { transcript: string } };
type SR = { lang: string; continuous: boolean; interimResults: boolean; start(): void; stop(): void; onresult: ((e: { resultIndex: number; results: ArrayLike<SRes> }) => void) | null; onend: (() => void) | null; onerror: (() => void) | null };
const SRClass = (): (new () => SR) | null => { const w = window as unknown as { SpeechRecognition?: new () => SR; webkitSpeechRecognition?: new () => SR }; return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null; };
const MAX_S = 150;
const mime = () => ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg'].find((m) => typeof MediaRecorder !== 'undefined' && MediaRecorder.isTypeSupported(m));
const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
type P = { placeholder?: string; label?: string; initial?: string; rows?: number; audio?: boolean; speechLang?: string; autoFocus?: boolean; onSubmit: (body: string, audio: Blob | null) => Promise<void>; onCancel?: () => void };

export function Composer({ placeholder = 'Escribí tu comentario…', label = 'Enviar', initial = '', rows = 3, audio = true, speechLang = 'es-AR', autoFocus, onSubmit, onCancel }: P) {
  const [val, setVal] = useState(initial); const [busy, setBusy] = useState(false); const [dict, setDict] = useState(false); const [rec, setRec] = useState(false); const [secs, setSecs] = useState(0);
  const [clip, setClip] = useState<{ blob: Blob; url: string } | null>(null); const [msg, setMsg] = useState(''); const [ask, setAsk] = useState<'dict' | 'rec' | null>(null); const [can, setCan] = useState({ dict: false, rec: false });
  const sr = useRef<SR | null>(null), mr = useRef<MediaRecorder | null>(null), tm = useRef<ReturnType<typeof setInterval> | null>(null), stream = useRef<MediaStream | null>(null), url = useRef<string | null>(null);
  useEffect(() => { setCan({ dict: !!SRClass(), rec: audio && !!navigator.mediaDevices?.getUserMedia && typeof MediaRecorder !== 'undefined' }); }, [audio]);
  useEffect(() => () => { sr.current?.stop(); if (mr.current?.state === 'recording') mr.current.stop(); stream.current?.getTracks().forEach((t) => t.stop()); if (tm.current) clearInterval(tm.current); if (url.current) URL.revokeObjectURL(url.current); }, []);

  const dictate = (force = false) => {
    if (dict) { sr.current?.stop(); return; }
    if (rec && !force) { setAsk('dict'); return; }
    setAsk(null);
    const C = SRClass(); if (!C) return; const r = new C(); r.lang = speechLang; r.continuous = true; r.interimResults = false; setMsg('');
    r.onresult = (e) => { let t = ''; for (let i = e.resultIndex; i < e.results.length; i++) if (e.results[i]!.isFinal) t += e.results[i]![0].transcript; t = t.trim(); if (t) setVal((v) => (v && !/\s$/.test(v) ? v + ' ' : v) + t); };
    r.onend = () => setDict(false); r.onerror = () => { setDict(false); setMsg('No se pudo usar el micrófono para dictar.'); };
    sr.current = r; try { r.start(); setDict(true); } catch { setDict(false); }
  };
  const stopRec = () => { if (mr.current?.state === 'recording') mr.current.stop(); };
  const record = async (force = false) => {
    if (rec) { stopRec(); return; }
    if (dict && !force) { setAsk('rec'); return; }
    setAsk(null); sr.current?.stop(); setMsg(''); try {
      const s = await navigator.mediaDevices.getUserMedia({ audio: true }); stream.current = s; const m = mime(); const R = new MediaRecorder(s, { ...(m ? { mimeType: m } : {}), audioBitsPerSecond: 32000 }); const ch: Blob[] = [];
      R.ondataavailable = (e) => { if (e.data.size) ch.push(e.data); };
      R.onstop = () => { s.getTracks().forEach((t) => t.stop()); if (tm.current) clearInterval(tm.current); setRec(false); const blob = new Blob(ch, { type: R.mimeType || m || 'audio/webm' }); if (blob.size) { if (url.current) URL.revokeObjectURL(url.current); url.current = URL.createObjectURL(blob); setClip({ blob, url: url.current }); } };
      mr.current = R; R.start(); setRec(true); setSecs(0); tm.current = setInterval(() => setSecs((n) => { if (n + 1 >= MAX_S) stopRec(); return n + 1; }), 1000);
    } catch { setMsg('No se pudo acceder al micrófono. Revisá el permiso del navegador.'); }
  };
  const drop = () => { if (url.current) URL.revokeObjectURL(url.current); url.current = null; setClip(null); };
  const submit = async (e: React.FormEvent) => { e.preventDefault(); if (busy) return; stopRec(); sr.current?.stop(); const body = val.trim(); if (!body && !clip) return; setBusy(true); setMsg('');
    try { await onSubmit(body, clip?.blob ?? null); setVal(''); drop(); } catch { setMsg('No se pudo enviar. Reintentá.'); } finally { setBusy(false); } };

  return (
    <form className="fbk-cmp" onSubmit={submit}>
      <textarea name="body" maxLength={2000} rows={rows} placeholder={placeholder} autoFocus={autoFocus} aria-label="Comentario" value={val} onChange={(e) => setVal(e.target.value)} />
      {clip && <div className="fbk-clip"><audio controls src={clip.url} preload="metadata" /><button type="button" className="fbk-lnk" onClick={drop}>Quitar audio</button></div>}
      {rec && <p className="fbk-live"><i /> Grabando {fmt(secs)} / {fmt(MAX_S)}</p>}
      {dict && <p className="fbk-live"><i /> Escuchando… hablá y se escribe solo</p>}
      {ask && (<p className="fbk-ask" role="alert">{ask === 'dict' ? 'Estás grabando un audio. ¿Querés detenerlo para dictar por voz?' : 'Estás dictando por voz. ¿Querés desactivarlo para grabar un audio?'}<button type="button" className="fbk-b pri" onClick={() => { if (ask === 'dict') { stopRec(); dictate(true); } else { void record(true); } }}>Sí</button><button type="button" className="fbk-b" onClick={() => setAsk(null)}>No</button></p>)}
      {msg && <p className="fbk-err" role="alert">{msg}</p>}
      <div className="fbk-row">
        <button className="fbk-b pri" disabled={busy}>{busy ? 'Enviando…' : label}</button>
        {can.dict && <button type="button" className={`fbk-b ${dict ? 'on' : ''}`} onClick={() => dictate()} aria-pressed={dict} title="Dictar por voz">🎤 Dictar</button>}
        {can.rec && <button type="button" className={`fbk-b ${rec ? 'rec' : ''}`} onClick={() => void record()} aria-pressed={rec} title="Grabar un audio">{rec ? '■ Detener' : '⏺ Audio'}</button>}
        {onCancel && <button type="button" className="fbk-b" onClick={onCancel}>Cancelar</button>}
      </div>
    </form>
  );
}
