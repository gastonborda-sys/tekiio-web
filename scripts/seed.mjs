// Genera supabase/seed.sql desde src/data/*.json (semilla del prototipo). UUIDs determinísticos → re-ejecutable con ON CONFLICT DO NOTHING.
// Orden: schema.sql → migrations/002 → seed.sql. Ejecutar: node scripts/seed.mjs
import fs from 'node:fs'; import crypto from 'node:crypto';
const J = (n) => JSON.parse(fs.readFileSync(`src/data/${n}.json`, 'utf8'));
const uid = (k) => { const h = crypto.createHash('sha1').update('tekiio:' + k).digest('hex'); return `${h.slice(0, 8)}-${h.slice(8, 12)}-5${h.slice(13, 16)}-a${h.slice(17, 20)}-${h.slice(20, 32)}`; };
const q = (v) => (v === null || v === undefined ? 'null' : typeof v === 'number' ? String(v) : typeof v === 'boolean' ? String(v) : `'${String(v).replace(/'/g, "''")}'`);
const i = (s) => (s === null || s === undefined || s === '' ? 'null' : `'${JSON.stringify({ es: s }).replace(/'/g, "''")}'::jsonb`);
const js = (o) => (o === null || o === undefined ? 'null' : `'${JSON.stringify(o).replace(/'/g, "''")}'::jsonb`);
const out = []; const ins = (t, cols, rows, conflict = 'on conflict do nothing') => { if (!rows.length) return; out.push(`insert into ${t} (${cols.join(', ')}) values\n${rows.map((r) => '  (' + r.join(', ') + ')').join(',\n')}\n${conflict};`); };
const INDSLUG = ['logistica', 'manufactura', 'retail', 'alimentos-y-bebidas', 'servicios-financieros', 'tecnologia', 'hospitalidad', 'salud']; const CASESLUG = { telcomnfe: 'telcomnfe', xtract: 'xtract', tecnoaccion: 'tecno-accion', betwarrior: 'betwarrior', flybondi: 'flybondi', fch: 'fundacion-chile', payjoy: 'payjoy' };
const assets = J('assets'); const slug = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
out.push('-- GENERADO por scripts/seed.mjs — no editar a mano', 'begin;');
// ---- media_assets (116) + icons (13)
const mid = (blob) => (blob ? uid('media:' + blob.replace('/_blob/', '')) : null);
const mrows = Object.entries(assets).map(([blob, p]) => { const ext = p.split('.').pop(); const kind = ext === 'svg' ? 'svg' : ext === 'mp4' ? 'video_file' : 'image'; const name = p.split('/').pop(); return [q(mid(blob)), q(kind), q(name), q(p), q(blob)]; });
ins('media_assets', ['id', 'kind', 'name', 'storage_path', 'legacy_blob'], mrows);
const IC = J('ic'); ins('icons', ['key', 'media_id', 'label'], [...Object.entries(IC).map(([k, v]) => [q(k), q(mid(v)), q(k)]), [q('crecimiento'), q(mid(IC.apps)), q('crecimiento (provisorio: usa el ícono apps; C-17)')]]); // PayJoy usa la clave 'crecimiento', inexistente en el prototipo → cae en 'apps'
// ---- países y oficinas
const C = J('countries'); ins('countries', ['iso', 'name', 'dial', 'flag_path', 'orden'], C.map((c, k) => [q(c[0]), i(c[1]), q(String(c[2])), q(`/flags/${c[0]}.svg`), k]));
const cname = Object.fromEntries(C.map((c) => [c[0], c[1]])); const offices = J('offices'); const globe = J('globe');
const isoOf = (name) => C.find((c) => c[1] === name)[0];
ins('offices', ['id', 'country_iso', 'city', 'lat', 'lon', 'orden', 'globe_order'], offices.map((o, k) => { const iso = isoOf(o[0]); const g = globe.findIndex((x) => x[0] === iso); const gg = globe[g]; return [q(uid('office:' + iso)), q(iso), i(o[1]), gg[3], gg[4], k, g]; }));
// ---- ajustes, idiomas ya sembrados en schema.sql
const sizes = J('sizes');
ins('site_settings', ['key', 'value'], [['contact_email', js('marketing@tekiio.com')], ['company_size_buckets', js(sizes)], ['show_services', js(false)], ['footer_claim', js('Go global. Act local.')], ['copyright', js('© 2026 Tekiio')]].map((r) => [q(r[0]), r[1]]), 'on conflict (key) do update set value = excluded.value');
ins('social_links', ['id', 'network', 'url', 'orden'], [['instagram', 'https://www.instagram.com/tekiio.oficial/'], ['linkedin', 'https://www.linkedin.com/company/tekiio-netsuite-global/'], ['youtube', 'https://www.youtube.com/@netsuite-tekiio'], ['facebook', 'https://www.facebook.com/grupo.tekiio/']].map((r, k) => [q(uid('social:' + r[0])), q(r[0]), q(r[1]), k]));
// ---- navegación (header 4, footer 7 con Capacitaciones/Blog ocultos, legales 4)
const NAVU = { Servicios: '/servicios', Productos: '/productos', Industrias: '/industrias', 'Casos de Éxito': '/casos-de-exito', Alianzas: '/alianzas', 'Quiénes somos': '/quienes-somos' };
const FOOTU = { Nosotros: '/quienes-somos', Servicios: '/servicios', Productos: '/productos', Industrias: '/industrias', Capacitaciones: '/capacitaciones', 'Casos de Éxito': '/casos-de-exito', Alianzas: '/alianzas', Blog: '/blog', Contacto: '/contacto' };
const navRows = [...J('nav').map((l, k) => ['header', l, NAVU[l], k, true, null]), ...J('foot').map((l, k) => ['footer_menu', l, FOOTU[l], k, !['Capacitaciones', 'Blog'].includes(l), null]),
  ['footer_legal', 'Política de privacidad', '/legales#lg-priv', 0, true, null], ['footer_legal', 'Política de cookies', '/legales#lg-cook', 1, true, null], ['footer_legal', 'Configurar cookies', '/legales', 2, true, 'open_cookie_settings'], ['footer_legal', 'Declaración de accesibilidad', '/legales#lg-acc', 3, true, null]];
ins('nav_items', ['id', 'area', 'label', 'url', 'orden', 'visible', 'action'], navRows.map((r) => [q(uid(`nav:${r[0]}:${r[1]}`)), q(r[0]), i(r[1]), q(r[2]), r[3], q(r[4]), q(r[5])]));
// ---- grupos de integración, métricas, logos
ins('integration_groups', ['id', 'name', 'partners', 'keywords', 'orden'], J('integr').map((r, k) => [q(uid('integr:' + r[0])), i(r[0]), `array[${r[1].split(' · ').map(q).join(',')}]::text[]`, q(r[2]), k]));
ins('metrics', ['id', 'sign', 'value', 'unit', 'label', 'image_id', 'pos', 'orden', 'description', 'featured'], J('metrics').map((m, k) => [q(uid('metric:' + m.label)), q(m.sign), m.v, q(m.unit), i(m.label), q(mid(m.img)), q(m.pos), k, m.desc ? i(m.desc) : 'null', m.first ? 'true' : 'false']));
ins('trust_logos', ['id', 'name', 'media_id', 'dark_tone', 'orden'], J('trust').map((t, k) => [q(uid('trust:' + t[0])), q(t[0]), q(mid(t[1])), q(!!t[2]), k]));
// ---- ABM de clientes (C01–C120): activos y borradores; la evidencia va a client_evidence (interna). Archivo generado por scripts/clients.mjs
const CL = J('clients'); const arr = (a) => `array[${(a ?? []).map(q).join(',')}]::text[]`;
ins('clients', ['id', 'code', 'name', 'logo_url', 'logo_state', 'logo_candidate', 'white_logo', 'scope', 'countries', 'countries_pending', 'country_status', 'use', 'case_code', 'status', 'blocked', 'orden', 'dark_tone', 'industry', 'size_range', 'size_status', 'size_note'], CL.map((c) => [q(uid('client:' + c.id)), q(c.id), q(c.name), q(c.logo), q(c.logoState), q(c.logoCandidate ?? c.logoSource ?? null), q(!!c.whiteLogo), q(c.scope), arr(c.countries), arr(c.countriesPending), q(c.countryStatus), q(c.use), q(c.caseCode ?? null), q(c.status), q(c.blocked), c.order, q(!!c.dark), q(c.industry), q(c.size), q(c.sizeStatus), q(c.sizeNote ?? null)]), 'on conflict (code) do nothing');
ins('client_evidence', ['client_id', 'note', 'sources', 'size_source'], CL.map((c) => [q(uid('client:' + c.id)), q(c.evidence.note), arr(c.evidence.sources), q(c.evidence.sizeSource ?? null)]), 'on conflict (client_id) do nothing');
// ---- hero
const hero = J('hero');
ins('hero_slides', ['id', 'eyebrow', 'title_1', 'title_2', 'lead', 'cta_label', 'cta_url', 'image_id', 'video_id', 'object_pos', 'with_graph', 'kind', 'orden'], hero.map((s, k) => [q(uid('hero:' + s.n)), i(s.eyebrow), i(s.t1), i(s.t2), i(s.lead), i(s.cta), q(s.target), s.image ? q(mid(s.image)) : 'null', s.video ? q(mid(s.video)) : 'null', q(s.pos), q(s.kind === 'graph'), q(s.kind), k]));
// ---- soluciones
const groups = J('sol_groups'); ins('solution_groups', ['id', 'label', 'short', 'title', 'text', 'orden'], groups.map((g, k) => [q(g.id), i(g.label), i(g.short), i(g.title), i(g.text), k]));
const sol = J('sol_items'), det = J('sol_detail'); const gid = (g) => groups[g].id;
const cat = (s) => (s.g === 0 ? 'Localización fiscal' : s.id === 'esp-sh' ? 'Producto Tekiio' : 'Familia NetSuite');
const ICK = Object.fromEntries(Object.entries(IC).map(([k, v]) => [v, k]));
ins('contents', ['id', 'kind', 'category', 'name', 'slug', 'path', 'status', 'lang_state', 'orden'], [
  ...sol.map((s, k) => [q(uid('content:' + s.id)), q('solution'), q(cat(s)), q(s.name), q(s.path.split('/').pop()), q(s.path), q('published'), q('{"es":"ok","en":"none","pt":"none"}'), k]),
  ...J('ind8').map((x, k) => [q(uid('content:ind:' + k)), q('industry'), q('Industria'), q(x.label), q(INDSLUG[k]), q(`/industrias/${INDSLUG[k]}`), q('published'), q('{"es":"ok","en":"none","pt":"none"}'), k]),
  ...J('cases').map((c, k) => [q(uid('content:case:' + c.id)), q('case'), q('Caso de éxito'), q(c.name), q(CASESLUG[c.id]), q(`/casos-de-exito/${CASESLUG[c.id]}`), q('published'), q('{"es":"ok","en":"none","pt":"none"}'), k]),
]);
ins('solutions', ['id', 'content_id', 'group_id', 'code', 'name', 'brief', 'country_iso', 'icon_key', 'ready', 'orden'], sol.map((s, k) => [q(uid('sol:' + s.id)), q(uid('content:' + s.id)), q(gid(s.g)), q(s.id), i(s.name), i(s.brief), q(s.iso ?? null), q(s.icon ? ICK[s.icon] : null), q(s.ready), k]));
const dets = [], blocks = [], bitems = [];
sol.forEach((s) => { const d = det[s.id]; if (!d) return; const sid = uid('sol:' + s.id);
  dets.push([q(sid), i(d.kicker), i(d.title), i(d.desc), q(!!d.demo), i(d.valueTitle), i(d.valueText), i(d.cardsTitle), i(d.finA), i(d.finB), i(d.finText)]);
  let bo = 0; const blk = (type, title, note, items) => { const bid = uid(`blk:${s.id}:${bo}`); blocks.push([q(bid), q(sid), q(type), i(title), i(note), bo++]); items.forEach((it, k) => bitems.push([q(uid(`bi:${bid}:${k}`)), q(bid), q(it.icon ?? null), i(it.heading), i(it.body), it.chips ? js({ es: it.chips }) : 'null', k])); };
  (d.blocks ?? []).forEach((b) => blk('bullets', b.title, null, b.items.map((t) => ({ body: t })))); if (d.cards?.length) blk('cards', d.cardsTitle ?? null, null, d.cards.map((c) => ({ icon: c.ic, heading: c.t, body: c.d || null, chips: c.chips?.length ? c.chips : null })));
  if (d.flow) blk('flow', d.flow.title, d.flow.note || null, d.flow.nodes.map((n) => ({ body: n }))); });
ins('solution_details', ['solution_id', 'kicker', 'title', 'descr', 'show_demo', 'value_title', 'value_text', 'cards_title', 'fin_a', 'fin_b', 'fin_text'], dets);
ins('solution_blocks', ['id', 'solution_id', 'type', 'title', 'note', 'orden'], blocks); ins('solution_block_items', ['id', 'block_id', 'icon_key', 'heading', 'body', 'chips', 'orden'], bitems);
ins('process_steps', ['id', 'icon_key', 'title', 'body', 'orden'], J('steps').map((s, k) => [q(uid('step:' + k)), q(s[0]), i(s[1]), i(s[2]), k]));
ins('pnp_items', ['id', 'icon_key', 'title', 'body', 'orden'], J('pnp').map((s, k) => [q(uid('pnp:' + k)), q(s[0]), i(s[1]), i(s[2]), k]));
// ---- industrias
const ind8 = J('ind8'), inds = J('inds'), indkw = J('ind_kw');
ins('industries', ['id', 'content_id', 'label', 'sub', 'need', 'image_id', 'icon_media_id', 'search_keywords', 'orden'], ind8.map((x, k) => [q(uid('ind:' + k)), q(uid('content:ind:' + k)), i(x.label), i(x.sub), i(x.need), q(mid(inds[x.k].img)), q(mid(inds[x.k].icon)), q(indkw[inds[x.k].label] ?? null), k]));
const iit = []; ind8.forEach((x, k) => { x.des.forEach((t, j) => iit.push([q(uid(`ii:${k}:c:${j}`)), q(uid('ind:' + k)), q('challenge'), i(t), j])); x.prop.forEach((t, j) => iit.push([q(uid(`ii:${k}:p:${j}`)), q(uid('ind:' + k)), q('proposal'), i(t), j])); });
ins('industry_items', ['id', 'industry_id', 'kind', 'text', 'orden'], iit);
ins('industry_solutions', ['industry_id', 'solution_id', 'orden'], ind8.flatMap((x, k) => x.rel.map((r, j) => [q(uid('ind:' + k)), q(uid('sol:' + r)), j])));
ins('why_items', ['id', 'title', 'body', 'orden'], J('why').map((w, k) => [q(uid('why:' + k)), i(w.t), i(w.d), k]));
ins('differentiators', ['id', 'title', 'body', 'orden'], J('ab_dif').map((w, k) => [q(uid('dif:' + k)), i(w[0]), i(w[1]), k]));
// ---- casos
const cases = J('cases'), cdet = J('case_det'), home = J('home_cases'); const homeBy = Object.fromEntries(home.map((h, k) => [h.name, [h, k]]));
ins('cases', ['id', 'content_id', 'code', 'name', 'industry_label', 'employees', 'region_label', 'solution_summary', 'search_keywords', 'logo_id', 'logo_height', 'image_id', 'home_featured', 'home_order', 'home_tagline', 'home_image_id', 'home_logo_id', 'intro', 'result', 'cta_title', 'detail_pending', 'orden'],
  cases.map((c, k) => { const h = homeBy[c.name]; const d = cdet[c.id]; return [q(uid('case:' + c.id)), q(uid('content:case:' + c.id)), q(c.id), q(c.name), i(c.ind), c.emp ? c.emp : 'null', i(c.cty || null), i(c.sol), q(c.kw), q(mid(c.logo ?? null)), (c.lh ?? homeBy[c.name]?.[0].lh ?? 'null'), q(mid(c.img ?? null)), q(!!h), h ? h[1] : 'null', i(h ? h[0].text : null), q(h ? mid(h[0].img) : null), q(h ? mid(h[0].logo) : null), i(d?.intro), i(d?.res), i(d?.cta), q(!d), k]; }));
const cb = [], cbi = []; cases.forEach((c) => { (cdet[c.id]?.blocks ?? []).forEach((b, k) => { const id = uid(`cb:${c.id}:${k}`); cb.push([q(id), q(uid('case:' + c.id)), i(b.h), i(b.t), k]); b.items.forEach((it, j) => cbi.push([q(uid(`cbi:${id}:${j}`)), q(id), q(it[0]), i(it[1]), j])); }); });
ins('case_blocks', ['id', 'case_id', 'heading', 'text', 'orden'], cb); ins('case_block_items', ['id', 'block_id', 'icon_key', 'text', 'orden'], cbi);
const tags = ['NetSuite', 'localización', 'integración', 'cuentas a pagar']; ins('tags', ['id', 'name', 'orden'], tags.map((t, k) => [q(uid('tag:' + t)), i(t), k]));
ins('case_tags', ['case_id', 'tag_id'], cases.flatMap((c) => tags.filter((t) => c.sol.includes(t)).map((t) => [q(uid('case:' + c.id)), q(uid('tag:' + t))])));
// ---- legales, cookies, formulario, búsqueda
const legal = J('legal'); const KEY = { 'lg-priv': 'privacy', 'lg-cook': 'cookies', 'lg-acc': 'accessibility' };
ins('legal_docs', ['id', 'doc_key', 'title', 'updated_on', 'updated_label', 'policy_version', 'orden'], legal.map((l, k) => [q(uid('legal:' + l.id)), q(KEY[l.id]), i(l.title), q('2026-11-01'), i(l.updated), q('2026-11'), k]));
ins('legal_articles', ['id', 'doc_id', 'heading', 'body', 'orden'], legal.flatMap((l) => l.articles.map((a, k) => [q(uid(`la:${l.id}:${k}`)), q(uid('legal:' + l.id)), i(a.h), js({ es: a.html }), k])));
ins('cookie_categories', ['key', 'title', 'banner_desc', 'policy_desc', 'always_on', 'orden'], [['essential', 'Esenciales', 'Necesarias para el funcionamiento del sitio. Siempre activas.', 'Necesarias para que el sitio funcione: navegación, seguridad, idioma y el registro de sus preferencias de cookies. No pueden desactivarse.', true], ['analytics', 'Analíticas', 'Nos ayudan a entender cómo se usa el sitio y a mejorarlo.', 'Nos ayudan a conocer cómo se usa el sitio (páginas visitadas, tiempo de permanencia, origen del tráfico) para mejorar su contenido y rendimiento. Los datos se analizan de forma agregada.', false], ['marketing', 'Marketing', 'Miden campañas y personalizan contenidos de Tekiio.', 'Permiten medir la eficacia de nuestras campañas y mostrarle contenidos de Tekiio más relevantes en otros sitios y plataformas.', false]].map((c, k) => [q(c[0]), i(c[1]), i(c[2]), i(c[3]), q(c[4]), k]));
ins('forms', ['id', 'key', 'name', 'page_path'], [[q(uid('form:contact')), q('contact'), q('Contacto'), q('/contacto')]]);
ins('form_reasons', ['id', 'form_id', 'label', 'orden'], J('reasons').map((r, k) => [q(uid('reason:' + k)), q(uid('form:contact')), i(r), k]));
ins('search_synonyms', ['term', 'expands_to'], Object.entries(J('syn')).map(([t, e]) => [q(t), q(e)]));
out.push('commit;');
fs.writeFileSync('supabase/seed.sql', out.join('\n\n') + '\n'); console.log('seed.sql', (fs.statSync('supabase/seed.sql').size / 1024).toFixed(0) + ' KB');
