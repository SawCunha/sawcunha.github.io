import { act, fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ThemeToggle } from './ThemeToggle';

describe('ThemeToggle', () => {
  let systemChange: (event: { matches: boolean }) => void = () => undefined;

  beforeEach(() => {
    localStorage.clear();
    document.documentElement.dataset.theme = 'light';
    vi.stubGlobal('matchMedia', () => ({
      matches: false,
      addEventListener: (_: string, listener: typeof systemChange) => {
        systemChange = listener;
      },
      removeEventListener: () => undefined
    }));
  });

  it('troca o tema, guarda a escolha e atualiza o nome do botão', () => {
    render(<ThemeToggle />);

    fireEvent.click(screen.getByRole('button', { name: 'Mudar para o tema escuro' }));

    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(localStorage.getItem('theme')).toBe('dark');
    expect(screen.getByRole('button', { name: 'Mudar para o tema claro' })).toBeInTheDocument();
  });

  it('acompanha o sistema só enquanto não há escolha salva', () => {
    render(<ThemeToggle />);

    act(() => {
      systemChange({ matches: true });
    });
    expect(document.documentElement.dataset.theme).toBe('dark');

    fireEvent.click(screen.getByRole('button'));
    act(() => {
      systemChange({ matches: true });
    });
    expect(document.documentElement.dataset.theme).toBe('light');
  });
});
