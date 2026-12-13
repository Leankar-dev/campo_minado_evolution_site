import { describe, expect, it } from 'vitest';
import {
  createGame,
  flagsLeft,
  neighbors,
  reveal,
  toggleFlag,
  type Game,
} from '../../src/demo/engine';

/** Gerador determinístico, para partidas reproduzíveis. */
function seeded(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

const mines = (game: Game) => game.cells.filter((c) => c.mine).length;
const find = (game: Game, mine: boolean) =>
  game.cells.findIndex((c) => c.mine === mine && !c.revealed);

/** Primeira partida, a partir da célula 0, que não termina de imediato. */
function started(): Game {
  for (let seed = 1; ; seed++) {
    const game = reveal(createGame(6, 6, 5), 0, seeded(seed));
    if (game.status === 'playing') return game;
  }
}

describe('neighbors', () => {
  it('respeita cantos, bordas e miolo', () => {
    expect(neighbors(6, 6, 0)).toHaveLength(3);
    expect(neighbors(6, 6, 2)).toHaveLength(5);
    expect(neighbors(6, 6, 7)).toHaveLength(8);
    expect(neighbors(6, 6, 35)).toHaveLength(3);
  });
});

describe('primeiro toque', () => {
  it('é sempre seguro, assim como as vizinhas', () => {
    for (let seed = 1; seed <= 200; seed++) {
      const first = seed % 36;
      const game = reveal(createGame(6, 6, 5), first, seeded(seed));
      expect(mines(game)).toBe(5);
      for (const i of [first, ...neighbors(6, 6, first)]) {
        expect(game.cells[i]!.mine).toBe(false);
        expect(game.cells[i]!.revealed).toBe(true);
      }
      expect(game.status).not.toBe('lost');
    }
  });

  it('calcula as minas vizinhas', () => {
    const game = started();
    game.cells.forEach((cell, i) => {
      const expected = neighbors(6, 6, i).filter((n) => game.cells[n]!.mine);
      expect(cell.adjacent).toBe(expected.length);
    });
  });

  it('mantém bandeiras colocadas antes dele', () => {
    const flagged = toggleFlag(createGame(6, 6, 5), 35);
    const game = reveal(flagged, 0, seeded(3));
    expect(game.cells[35]!.flagged).toBe(true);
    expect(flagsLeft(game)).toBe(4);
  });
});

describe('partida', () => {
  it('perde ao abrir uma mina e mostra todas', () => {
    const game = started();
    const target = find(game, true);
    const lost = reveal(game, target);
    expect(lost.status).toBe('lost');
    expect(lost.exploded).toBe(target);
    expect(lost.cells.every((c) => !c.mine || c.revealed)).toBe(true);
  });

  it('vence ao abrir todas as células seguras', () => {
    let game = started();
    while (game.status === 'playing') game = reveal(game, find(game, false));
    expect(game.status).toBe('won');
  });

  it('não muda depois do fim', () => {
    const game = started();
    const lost = reveal(game, find(game, true));
    expect(reveal(lost, find(lost, false))).toBe(lost);
    expect(toggleFlag(lost, find(lost, false))).toBe(lost);
  });
});

describe('bandeiras', () => {
  it('protege a célula e pode ser retirada', () => {
    const game = started();
    const target = find(game, true);
    const flagged = toggleFlag(game, target);
    expect(reveal(flagged, target)).toBe(flagged);
    expect(toggleFlag(flagged, target).cells[target]!.flagged).toBe(false);
  });

  it('não pode ser colocada em célula aberta', () => {
    const game = started();
    expect(toggleFlag(game, 0)).toBe(game);
  });

  it('não altera a partida original', () => {
    const game = createGame(6, 6, 5);
    toggleFlag(game, 0);
    expect(game.cells[0]!.flagged).toBe(false);
  });
});
