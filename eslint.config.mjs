import next from 'eslint-config-next';
export default [...next, { ignores: ['reference/**', 'design-system/**', 'docs/**', '.next/**', 'tests/**'] }];
