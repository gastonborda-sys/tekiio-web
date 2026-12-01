// Slugs de casos (id del prototipo → URL). Los de industrias y soluciones vienen de la base (contents.slug / path).
export const CASE_SLUGS: Record<string, string> = { telcomnfe: 'telcomnfe', xtract: 'xtract', tecnoaccion: 'tecno-accion', betwarrior: 'betwarrior', flybondi: 'flybondi', fch: 'fundacion-chile', payjoy: 'payjoy' };
export const caseSlugByName = (name: string) => ({ BetWarrior: 'betwarrior', PayJoy: 'payjoy', 'Tecno Acción': 'tecno-accion' } as Record<string, string>)[name] ?? '';
