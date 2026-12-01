'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
export function Nav({ items }: { items: { href: string; label: string }[] }) {
  const p = usePathname();
  return <>{items.map((i) => <Link key={i.href} href={i.href} aria-current={(i.href === '/admin' ? p === '/admin' : p.startsWith(i.href)) ? 'page' : undefined}>{i.label}</Link>)}</>;
}
