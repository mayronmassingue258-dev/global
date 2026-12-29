/** Navegação completa (recarrega a página). Separada para poder ser simulada nos testes. */
export const leaveTo = (path: string) => window.location.replace(path);
