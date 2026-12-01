// Slugs propuestos (docs/plan-fase0-1.md §1). Orden = IND8 (reference/data/ind8.json).
export const INDUSTRY_SLUGS = ['logistica', 'manufactura', 'retail', 'alimentos-y-bebidas', 'servicios-financieros', 'tecnologia', 'hospitalidad', 'salud'] as const;
export const CASE_SLUGS: Record<string, string> = { telcomnfe: 'telcomnfe', xtract: 'xtract', tecnoaccion: 'tecno-accion', betwarrior: 'betwarrior', flybondi: 'flybondi', fch: 'fundacion-chile', payjoy: 'payjoy' };
export const caseSlugByName = (name: string) => ({ 'BetWarrior': 'betwarrior', 'PayJoy': 'payjoy', 'Tecno Acción': 'tecno-accion' } as Record<string, string>)[name] ?? '';
