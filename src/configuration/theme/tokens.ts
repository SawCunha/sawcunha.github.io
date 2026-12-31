/**
 * Cores: combinação v2-32 de Sanzo Wada (A Dictionary of Color Combinations, vol. 2),
 * com o teal da marca no lugar do azul-claro. Tons de superfície e texto derivados dela.
 */
export const color = {
  background: '#0c111d',
  surface: '#171e2c',
  surfaceRaised: '#222b3d',
  border: '#60697a',
  hairline: 'rgba(172, 184, 207, 0.22)',
  text: '#f3eadd',
  textMuted: '#acb8cf',
  /** Marca: links, ícones e botões. */
  primary: '#80dbd9',
  primarySoft: '#96d7d5',
  onPrimary: '#0b0f18',
  /** Dourado: só o que é atual ou merece destaque. */
  secondary: '#bc892b',
  onSecondary: '#0b0f18',
  /** Marinho: a cor que lidera, em áreas grandes. */
  lead: '#0c1d43'
} as const;

/** Tipografia: Zilla Slab (títulos) e Figtree (texto). Tamanhos crescem com a tela. */
export const type = {
  title: "'Zilla Slab', 'Zilla Slab Fallback', serif",
  text: "'Figtree', 'Figtree Fallback', sans-serif",
  caption: '0.875rem',
  body: 'clamp(1rem, 0.9755rem + 0.109vw, 1.062rem)',
  lead: 'clamp(1.2rem, 1.15rem + 0.223vw, 1.328rem)',
  h2: 'clamp(1.728rem, 1.592rem + 0.604vw, 2.075rem)',
  display: 'clamp(2.488rem, 2.193rem + 1.31vw, 3.242rem)',
  /** Cerca de 66 letras por linha na Figtree. */
  measure: '48ch'
} as const;

/** Largura comum a cabeçalho, seções e rodapé, para tudo alinhar à mesma margem. */
export const pageWidth = 'min(88%, 61rem)';
