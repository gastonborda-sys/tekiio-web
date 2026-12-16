import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { FEEDBACK_ON } from '@/lib/feedback';
import { AllComments } from '@/components/feedback/AllComments';
import '@/styles/feedback.css';
export const metadata: Metadata = { title: 'Todos los comentarios', robots: { index: false, follow: false } };
export default function Page() { if (!FEEDBACK_ON) notFound(); return <AllComments />; }
