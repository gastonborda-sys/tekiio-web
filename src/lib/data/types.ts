// Forma única del contenido que consume el front. La arma `local.ts` (JSON del prototipo) o `db.ts` (Supabase); las dos deben dar lo mismo (tests/unit/db-parity.test.ts).
export type NavItem = { label: string; url: string; visible: boolean; action?: string };
export type Case = { id: string; img?: string; logo?: string; lh?: number; name: string; ind: string; emp: number; cty: string; sol: string; kw: string };
export type CaseBlock = { h: string; t?: string; items: [string, string][] };
export type CaseDet = { intro?: string; blocks: CaseBlock[]; res?: string; cta?: string };
export type SolItem = { id: string; g: number; name: string; iso?: string; icon?: string; brief: string; ready: boolean; path: string };
export type SolDetail = { kicker: string; title: string; desc: string; demo?: boolean; valueTitle?: string; valueText?: string; cardsTitle?: string; cards?: { ic: string; t: string; d?: string; chips?: string[] }[]; flow?: { title: string; nodes: string[]; note?: string } | null; blocks?: { title: string; items: string[] }[]; finA?: string; finB?: string; finText?: string };
export type Industry = { slug: string; label: string; sub: string; need: string; img: string; icon: string; des: string[]; prop: string[]; rel: string[]; kw: string };
export type SiteData = {
  settings: { contactEmail: string; sizes: [string, string][]; showServices: boolean };
  nav: { header: NavItem[]; footer: NavItem[]; legal: NavItem[] };
  social: { key: 'instagram' | 'linkedin' | 'youtube' | 'facebook'; label: string; url: string }[];
  offices: [country: string, city: string][]; globe: [iso: string, name: string, city: string, lat: number, lon: number][];
  countries: [iso: string, name: string, dial: number][]; reasons: string[];
  hero: { n: number; pos: string; image: string; eyebrow: string; t1: string; t2: string; lead: string; cta: string; target: string; video: string; kind: 'ai' | 'map' | 'photo' | 'graph' }[];
  metrics: { sign: string; v: number; unit: string; label: string; img: string; pos: string; desc?: string; first?: boolean }[];
  trust: [name: string, logo: string, dark?: 1][];
  clients: Client[];
  homeCases: { name: string; text: string; img: string; logo: string; lh: number }[];
  industries: Industry[]; why: { t: string; d: string }[]; differentiators: [string, string][];
  cases: Case[]; caseDet: Record<string, CaseDet>;
  solGroups: { id: string; label: string; short: string; title: string; text: string }[]; solItems: SolItem[]; solDetail: Record<string, SolDetail>;
  steps: [icon: string, title: string, body: string][]; pnp: [icon: string, title: string, body: string][];
  integr: [name: string, partners: string, kw: string][]; syn: Record<string, string>;
  legal: { id: string; title: string; updated: string; articles: { h: string; html: string }[] }[];
  icons: Record<string, string>;
};

/** Ficha del ABM de clientes (C01–C120). `logo` = ruta pública. La evidencia interna nunca llega al sitio. */
export type Client = {
  id: string; name: string; logo: string | null; logoState: 'archivo' | 'enlace_pendiente' | 'sin_archivo'; scope: 'global' | 'por_pais'; countries: string[];
  countryStatus: 'verificado' | 'parcial' | 'pendiente'; use: 'carrusel_home' | 'solo_caso'; status: 'borrador' | 'activo' | 'archivado'; blocked: boolean; order: number; dark: boolean;
  industry: string | null; size: string | null; sizeStatus: string; caseCode?: string;
};
