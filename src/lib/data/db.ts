// Supabase (tablas de docs/supabase-schema.sql + supabase/migrations/002) → SiteData. Recibe las filas ya leídas (PostgREST o SQL): sin joins embebidos.
import type { SiteData, SolDetail } from './types';
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type Row = Record<string, any>; export type Rows = Record<string, Row[]>;
export const TABLES = ['site_settings', 'nav_items', 'social_links', 'offices', 'countries', 'form_reasons', 'hero_slides', 'metrics', 'trust_logos', 'clients', 'industries', 'industry_items', 'industry_solutions', 'why_items', 'differentiators', 'cases', 'case_blocks', 'case_block_items', 'solution_groups', 'solutions', 'solution_details', 'solution_blocks', 'solution_block_items', 'process_steps', 'pnp_items', 'integration_groups', 'search_synonyms', 'legal_docs', 'legal_articles', 'icons', 'media_assets', 'contents'] as const;
let L = 'es'; // idioma de la lectura en curso (fromRows es síncrona). Si la BD no trae el idioma, cae al español y translate.ts completa.
const es = (v: Row | null | undefined): string => (v && typeof v === 'object' ? (v[L] || v.es || '') : '') as string;
const by = (k = 'orden') => (a: Row, b: Row) => (a[k] ?? 0) - (b[k] ?? 0);
const LABEL: Record<string, string> = { instagram: 'Instagram', linkedin: 'LinkedIn', youtube: 'YouTube', facebook: 'Facebook' };
const LEGAL_ID: Record<string, string> = { privacy: 'lg-priv', cookies: 'lg-cook', accessibility: 'lg-acc' };
export function fromRows(r: Rows, lang = 'es'): SiteData {
  L = lang;
  const T = (t: string) => (r[t] ?? []).slice().sort(by());
  const media = new Map<string, Row>(T('media_assets').map((m) => [m.id, m])); const blob = (id: string | null | undefined) => (id ? `/_blob/${media.get(id)?.legacy_blob}` : '');
  const bare = (id: string | null | undefined) => (id ? String(media.get(id)?.legacy_blob) : '');
  const icons: Record<string, string> = Object.fromEntries(T('icons').map((i) => [i.key, blob(i.media_id)]));
  const settings = Object.fromEntries(T('site_settings').map((s) => [s.key, s.value]));
  const countries = T('countries'); const cname = (iso: string) => es(countries.find((c) => c.iso === iso)?.name);
  const navOf = (area: string) => T('nav_items').filter((n) => n.area === area).map((n) => ({ label: es(n.label), url: n.url, visible: n.visible, ...(n.action ? { action: n.action } : {}) }));
  const contents = new Map<string, Row>(T('contents').map((c) => [c.id, c])); const groups = T('solution_groups'); const solRows = T('solutions'); const codeOf = new Map(solRows.map((s) => [s.id, s.code]));
  const casesRows = T('cases');
  const solItems = solRows.map((s) => ({ id: s.code, g: groups.findIndex((g) => g.id === s.group_id), name: es(s.name), ...(s.country_iso ? { iso: s.country_iso } : {}), ...(s.icon_key ? { icon: icons[s.icon_key] } : {}), brief: es(s.brief), ready: s.ready, path: contents.get(s.content_id)?.path as string }));
  const solDetail: Record<string, SolDetail> = {};
  T('solution_details').forEach((d) => {
    const sol = solRows.find((s) => s.id === d.solution_id)!; const blocks = T('solution_blocks').filter((b) => b.solution_id === d.solution_id); const items = (bid: string) => T('solution_block_items').filter((i) => i.block_id === bid);
    const det: SolDetail = { kicker: es(d.kicker), title: es(d.title), desc: es(d.descr), demo: d.show_demo, valueTitle: es(d.value_title), valueText: es(d.value_text), cardsTitle: es(d.cards_title), finA: es(d.fin_a), finB: es(d.fin_b), finText: es(d.fin_text), blocks: blocks.filter((b) => b.type === 'bullets').map((b) => ({ title: es(b.title), items: items(b.id).map((i) => es(i.body)) })) };
    const cards = blocks.find((b) => b.type === 'cards'); if (cards) det.cards = items(cards.id).map((i) => ({ ic: i.icon_key, t: es(i.heading), d: es(i.body), chips: ((i.chips?.[L] ?? i.chips?.es) as string[]) ?? [] }));
    const flow = blocks.find((b) => b.type === 'flow'); det.flow = flow ? { title: es(flow.title), nodes: items(flow.id).map((i) => es(i.body)), note: es(flow.note) } : null;
    solDetail[sol.code] = det;
  });
  const cbl = T('case_blocks'); const cbi = T('case_block_items'); const caseDet: SiteData['caseDet'] = {};
  casesRows.filter((c) => !c.detail_pending).forEach((c) => { caseDet[c.code] = { intro: es(c.intro), blocks: cbl.filter((b) => b.case_id === c.id).map((b) => ({ h: es(b.heading), ...(b.text ? { t: es(b.text) } : {}), items: cbi.filter((i) => i.block_id === b.id).map((i) => [i.icon_key, es(i.text)] as [string, string]) })), res: es(c.result), cta: es(c.cta_title) }; });
  return {
    settings: { contactEmail: settings.contact_email, sizes: settings.company_size_buckets, showServices: !!settings.show_services },
    nav: { header: navOf('header'), footer: navOf('footer_menu'), legal: navOf('footer_legal') },
    social: T('social_links').map((s) => ({ key: s.network, label: LABEL[s.network]!, url: s.url })),
    offices: T('offices').map((o) => [cname(o.country_iso), es(o.city)]), globe: T('offices').slice().sort(by('globe_order')).map((o) => [o.country_iso, cname(o.country_iso), es(o.city), Number(o.lat), Number(o.lon)]),
    countries: countries.map((c) => [c.iso, es(c.name), Number(c.dial)]), reasons: T('form_reasons').map((x) => es(x.label)),
    hero: T('hero_slides').map((s) => ({ n: s.orden, pos: s.object_pos, kind: (s.kind ?? 'photo') as SiteData['hero'][number]['kind'], image: s.image_id ? bare(s.image_id) : '', eyebrow: es(s.eyebrow), t1: es(s.title_1), t2: es(s.title_2), lead: es(s.lead), cta: es(s.cta_label), target: s.cta_url, video: s.video_id ? blob(s.video_id) : '' })),
    metrics: T('metrics').map((m) => ({ sign: m.sign, v: m.value, unit: m.unit, label: es(m.label), img: blob(m.image_id), pos: m.pos, desc: m.description ? es(m.description) : '', first: !!m.featured })),
    clients: T('clients').map((c) => ({ id: c.code, name: c.name, logo: c.logo_url ?? null, logoState: c.logo_state, scope: c.scope, countries: c.countries ?? [], countryStatus: c.country_status, use: c.use, status: c.status, blocked: !!c.blocked, order: c.orden ?? 0, dark: !!c.dark_tone, industry: c.industry ?? null, size: c.size_range ?? null, sizeStatus: c.size_status ?? '', ...(c.case_code ? { caseCode: c.case_code } : {}) })) as SiteData['clients'],
    trust: T('trust_logos').map((t) => (t.dark_tone ? [t.name, blob(t.media_id), 1] : [t.name, blob(t.media_id)])) as SiteData['trust'],
    homeCases: casesRows.filter((c) => c.home_featured).sort(by('home_order')).map((c) => ({ name: c.name, text: es(c.home_tagline), img: blob(c.home_image_id), logo: blob(c.home_logo_id), lh: c.logo_height })),
    industries: T('industries').map((x) => ({ slug: String(contents.get(x.content_id)?.slug), label: es(x.label), sub: es(x.sub), need: es(x.need), img: blob(x.image_id), icon: blob(x.icon_media_id), des: T('industry_items').filter((i) => i.industry_id === x.id && i.kind === 'challenge').map((i) => es(i.text)), prop: T('industry_items').filter((i) => i.industry_id === x.id && i.kind === 'proposal').map((i) => es(i.text)), rel: T('industry_solutions').filter((i) => i.industry_id === x.id).map((i) => codeOf.get(i.solution_id) as string), kw: x.search_keywords ?? '' })),
    why: T('why_items').map((w) => ({ t: es(w.title), d: es(w.body) })), differentiators: T('differentiators').map((w) => [es(w.title), es(w.body)]),
    cases: casesRows.map((c) => ({ id: c.code, ...(c.image_id ? { img: blob(c.image_id) } : {}), ...(c.logo_id ? { logo: blob(c.logo_id) } : {}), lh: c.logo_height ?? undefined, name: c.name, ind: es(c.industry_label), emp: c.employees ?? 0, cty: es(c.region_label), sol: es(c.solution_summary), kw: c.search_keywords ?? '' })), caseDet,
    solGroups: groups.map((g) => ({ id: g.id, label: es(g.label), short: es(g.short), title: es(g.title), text: es(g.text) })), solItems, solDetail,
    steps: T('process_steps').map((s) => [s.icon_key, es(s.title), es(s.body)]), pnp: T('pnp_items').map((s) => [s.icon_key, es(s.title), es(s.body)]),
    integr: T('integration_groups').map((g) => [es(g.name), (g.partners as string[]).join(' · '), g.keywords ?? '']), syn: Object.fromEntries((r.search_synonyms ?? []).map((s) => [s.term, s.expands_to])),
    legal: T('legal_docs').map((d) => ({ id: LEGAL_ID[d.doc_key]!, title: es(d.title), updated: es(d.updated_label), articles: T('legal_articles').filter((a) => a.doc_id === d.id).map((a) => ({ h: es(a.heading), html: es(a.body) })) })),
    icons,
  };
}
