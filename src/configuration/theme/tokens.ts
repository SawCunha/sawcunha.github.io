/** Cores dos dois temas. Os valores ficam em src/tokens.css. */
export const color = {
  background: 'var(--background)',
  card: 'var(--card)',
  chip: 'var(--chip)',
  hairline: 'var(--hairline)',
  text: 'var(--text)',
  textMuted: 'var(--text-muted)',
  /** Teal legível como texto: títulos, links e ícones. */
  primaryText: 'var(--primary-text)',
  /** Teal como área: botões. */
  action: 'var(--action)',
  actionHover: 'var(--action-hover)',
  /** Dourado: só o que é atual. */
  secondary: 'var(--secondary)',
  current: 'var(--current)',
  onFill: 'var(--on-fill)',
  /** Fundo atrás dos ícones de skill, feitos para fundo escuro. */
  iconTile: 'var(--icon-tile)',
  /** Marinho do topo e do rodapé, igual nos dois temas. */
  lead: 'var(--lead)',
  onLead: 'var(--on-lead)',
  onLeadMuted: 'var(--on-lead-muted)',
  onLeadAccent: 'var(--on-lead-accent)'
} as const;

/** Tipografia: Cunha (títulos, criada para este site) e Figtree (texto). Tamanhos crescem com a tela. */
export const type = {
  title: "'Cunha', 'Cunha Fallback', sans-serif",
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
