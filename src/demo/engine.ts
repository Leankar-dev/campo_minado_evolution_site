/**
 * Regras da demonstração, espelhando os casos de uso do app
 * (gerar, revelar, marcar e verificar vitória). Funções puras.
 */
export interface Cell {
  mine: boolean;
  revealed: boolean;
  flagged: boolean;
  adjacent: number;
}

export type Status = 'ready' | 'playing' | 'won' | 'lost';

export interface Game {
  rows: number;
  cols: number;
  mines: number;
  cells: readonly Cell[];
  status: Status;
  /** Célula que causou a derrota. */
  exploded: number | null;
}

export type Random = () => number;

export function createGame(rows: number, cols: number, mines: number): Game {
  // O primeiro toque exclui até 9 células do sorteio.
  if (mines > rows * cols - 9) {
    throw new RangeError(`${mines} minas não cabem em ${rows}×${cols}`);
  }
  const cells = Array.from({ length: rows * cols }, () => ({
    mine: false,
    revealed: false,
    flagged: false,
    adjacent: 0,
  }));
  return { rows, cols, mines, cells, status: 'ready', exploded: null };
}

export function neighbors(rows: number, cols: number, index: number): number[] {
  const row = Math.floor(index / cols);
  const col = index % cols;
  const result: number[] = [];
  for (let r = row - 1; r <= row + 1; r++) {
    for (let c = col - 1; c <= col + 1; c++) {
      if (r === row && c === col) continue;
      if (r >= 0 && r < rows && c >= 0 && c < cols) result.push(r * cols + c);
    }
  }
  return result;
}

export const isOver = (game: Game): boolean =>
  game.status === 'won' || game.status === 'lost';

export const flagsLeft = (game: Game): number =>
  game.mines - game.cells.filter((cell) => cell.flagged).length;

/** Sorteia as minas fora da primeira célula e das vizinhas. */
function placeMines(game: Game, safe: number, random: Random): Cell[] {
  const excluded = new Set([safe, ...neighbors(game.rows, game.cols, safe)]);
  const candidates = game.cells
    .map((_, index) => index)
    .filter((index) => !excluded.has(index));

  for (let i = 0; i < game.mines; i++) {
    const j = i + Math.floor(random() * (candidates.length - i));
    [candidates[i], candidates[j]] = [candidates[j]!, candidates[i]!];
  }
  const mines = new Set(candidates.slice(0, game.mines));

  return game.cells.map((cell, index) => ({
    ...cell, // bandeiras colocadas antes do primeiro toque são mantidas
    mine: mines.has(index),
    adjacent: neighbors(game.rows, game.cols, index).filter((n) => mines.has(n))
      .length,
  }));
}

export function reveal(
  game: Game,
  index: number,
  random: Random = Math.random,
): Game {
  const target = game.cells[index];
  if (!target || isOver(game) || target.revealed || target.flagged) return game;

  const cells = (
    game.status === 'ready' ? placeMines(game, index, random) : game.cells
  ).map((cell) => ({ ...cell }));

  if (cells[index]!.mine) {
    for (const cell of cells) if (cell.mine) cell.revealed = true;
    return { ...game, cells, status: 'lost', exploded: index };
  }

  // Abertura em cascata a partir de células sem minas vizinhas.
  const pending = [index];
  while (pending.length > 0) {
    const current = pending.pop()!;
    const cell = cells[current]!;
    if (cell.revealed || cell.flagged) continue;
    cell.revealed = true;
    if (cell.adjacent === 0) {
      pending.push(...neighbors(game.rows, game.cols, current));
    }
  }

  const won = cells.every((cell) => cell.mine || cell.revealed);
  return { ...game, cells, status: won ? 'won' : 'playing' };
}

export function toggleFlag(game: Game, index: number): Game {
  const target = game.cells[index];
  if (!target || isOver(game) || target.revealed) return game;
  const cells = game.cells.map((cell, i) =>
    i === index ? { ...cell, flagged: !cell.flagged } : cell,
  );
  return { ...game, cells };
}
