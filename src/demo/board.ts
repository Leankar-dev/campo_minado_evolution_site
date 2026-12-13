import {
  createGame,
  flagsLeft,
  reveal,
  toggleFlag,
  type Game,
} from './engine';

interface Strings {
  flagModeOn: string;
  flagModeOff: string;
  status: Record<
    | 'ready'
    | 'revealedOne'
    | 'revealedMany'
    | 'flagged'
    | 'unflagged'
    | 'won'
    | 'lost',
    string
  >;
  playAgain: string;
  tryAgain: string;
  cell: Record<
    'hidden' | 'flagged' | 'mine' | 'empty' | 'numberOne' | 'numberMany',
    string
  >;
}

const ROWS = 6;
const COLS = 6;
const MINES = 5;
const LONG_PRESS_MS = 450;
const MOVE_TOLERANCE_PX = 10;

const fill = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key]));

const clock = (seconds: number) =>
  [Math.floor(seconds / 60), seconds % 60]
    .map((part) => String(part).padStart(2, '0'))
    .join(':');

export function mountDemo(root: HTMLElement): void {
  const find = <T extends Element>(selector: string): T => {
    const element = root.querySelector<T>(selector);
    if (!element) throw new Error(`Demonstração incompleta: ${selector}`);
    return element;
  };

  const strings = JSON.parse(root.dataset.strings ?? '{}') as Strings;
  const grid = find<HTMLElement>('[data-grid]');
  const buttons = [...grid.querySelectorAll<HTMLButtonElement>('[data-index]')];
  const minesOutput = find<HTMLElement>('[data-mines]');
  const timeOutput = find<HTMLElement>('[data-time]');
  const statusOutput = find<HTMLElement>('[data-status-text]');
  const flagModeButton = find<HTMLButtonElement>('[data-flag-mode]');
  const endPanel = find<HTMLElement>('[data-end]');
  const againButton = find<HTMLButtonElement>('[data-again]');
  const icon = (name: 'flag' | 'mine') =>
    find<HTMLTemplateElement>(`template[data-icon="${name}"]`).content;

  let game: Game = createGame(ROWS, COLS, MINES);
  let flagMode = false;
  let active = 0;
  let seconds = 0;
  let timer: number | undefined;

  function stopTimer() {
    window.clearInterval(timer);
    timer = undefined;
  }

  function cellLabel(index: number): string {
    const cell = game.cells[index]!;
    const values = {
      row: Math.floor(index / COLS) + 1,
      col: (index % COLS) + 1,
      count: cell.adjacent,
    };
    const { cell: text } = strings;
    if (cell.revealed && cell.mine) return fill(text.mine, values);
    if (cell.flagged) return fill(text.flagged, values);
    if (!cell.revealed) return fill(text.hidden, values);
    if (cell.adjacent === 0) return fill(text.empty, values);
    return fill(
      cell.adjacent === 1 ? text.numberOne : text.numberMany,
      values,
    );
  }

  function render() {
    buttons.forEach((button, index) => {
      const cell = game.cells[index]!;
      const state =
        cell.revealed && cell.mine
          ? index === game.exploded
            ? 'exploded'
            : 'mine'
          : cell.revealed
            ? 'open'
            : cell.flagged
              ? 'flagged'
              : 'hidden';
      button.dataset.state = state;
      button.setAttribute('aria-label', cellLabel(index));
      button.tabIndex = index === active ? 0 : -1;

      if (state === 'open') {
        button.dataset.number = String(cell.adjacent);
        button.textContent = cell.adjacent ? String(cell.adjacent) : '';
      } else {
        delete button.dataset.number;
        button.replaceChildren();
        if (state === 'flagged') button.append(icon('flag').cloneNode(true));
        if (state === 'mine' || state === 'exploded') {
          button.append(icon('mine').cloneNode(true));
        }
      }
    });
    minesOutput.textContent = String(flagsLeft(game));
    timeOutput.textContent = clock(seconds);
    root.dataset.game = game.status;
  }

  function finish() {
    stopTimer();
    againButton.textContent =
      game.status === 'won' ? strings.playAgain : strings.tryAgain;
    endPanel.hidden = false;
  }

  function open(index: number) {
    const before = game.cells.filter((cell) => cell.revealed).length;
    const next = reveal(game, index);
    if (next === game) return;
    game = next;

    if (game.status === 'playing') {
      timer ??= window.setInterval(() => {
        seconds += 1;
        timeOutput.textContent = clock(seconds);
      }, 1000);
      const count = game.cells.filter((cell) => cell.revealed).length - before;
      statusOutput.textContent =
        count === 1
          ? strings.status.revealedOne
          : fill(strings.status.revealedMany, { count });
    } else {
      statusOutput.textContent =
        game.status === 'won'
          ? fill(strings.status.won, { time: clock(seconds) })
          : strings.status.lost;
      finish();
    }
  }

  function mark(index: number) {
    const next = toggleFlag(game, index);
    if (next === game) return;
    game = next;
    statusOutput.textContent = game.cells[index]!.flagged
      ? strings.status.flagged
      : strings.status.unflagged;
    navigator.vibrate?.(20);
    render();
  }

  function restart() {
    stopTimer();
    game = createGame(ROWS, COLS, MINES);
    seconds = 0;
    endPanel.hidden = true;
    statusOutput.textContent = strings.status.ready;
    render();
  }

  const indexOf = (event: Event) => {
    const button = (event.target as Element).closest<HTMLButtonElement>(
      '[data-index]',
    );
    return button ? Number(button.dataset.index) : null;
  };

  // Toque longo marca. O clique que vem depois dele é ignorado.
  let pressTimer: number | undefined;
  let pressOrigin = { x: 0, y: 0 };
  let pointerType = 'mouse';
  let ignoreClick = false;
  const cancelPress = () => window.clearTimeout(pressTimer);

  grid.addEventListener('pointerdown', (event) => {
    const index = indexOf(event);
    pointerType = event.pointerType;
    ignoreClick = false;
    cancelPress();
    if (index === null || pointerType === 'mouse' || flagMode) return;
    pressOrigin = { x: event.clientX, y: event.clientY };
    pressTimer = window.setTimeout(() => {
      ignoreClick = true;
      active = index;
      mark(index);
    }, LONG_PRESS_MS);
  });
  grid.addEventListener('pointermove', (event) => {
    const moved = Math.hypot(
      event.clientX - pressOrigin.x,
      event.clientY - pressOrigin.y,
    );
    if (moved > MOVE_TOLERANCE_PX) cancelPress();
  });
  for (const type of ['pointerup', 'pointercancel', 'pointerleave'] as const) {
    grid.addEventListener(type, cancelPress);
  }

  grid.addEventListener('contextmenu', (event) => {
    const index = indexOf(event);
    if (index === null) return;
    event.preventDefault();
    // No toque, alguns navegadores disparam este evento no toque longo.
    if (pointerType !== 'mouse') return;
    active = index;
    mark(index);
  });

  grid.addEventListener('click', (event) => {
    const index = indexOf(event);
    if (index === null) return;
    if (ignoreClick) {
      ignoreClick = false;
      return;
    }
    active = index;
    if (flagMode) mark(index);
    else open(index);
    render();
  });

  grid.addEventListener('keydown', (event) => {
    pointerType = 'mouse';
    ignoreClick = false;
    const index = indexOf(event);
    if (index === null || event.ctrlKey || event.metaKey || event.altKey) return;

    if (event.key.toLowerCase() === 'f') {
      event.preventDefault();
      mark(index);
      return;
    }

    const row = Math.floor(index / COLS);
    const col = index % COLS;
    const moves: Record<string, [number, number]> = {
      ArrowUp: [row - 1, col],
      ArrowDown: [row + 1, col],
      ArrowLeft: [row, col - 1],
      ArrowRight: [row, col + 1],
      Home: [row, 0],
      End: [row, COLS - 1],
    };
    const target = moves[event.key];
    if (!target) return;
    event.preventDefault();
    const [r, c] = target;
    if (r < 0 || r >= ROWS || c < 0 || c >= COLS) return;
    active = r * COLS + c;
    render();
    buttons[active]!.focus();
  });

  flagModeButton.addEventListener('click', () => {
    flagMode = !flagMode;
    flagModeButton.setAttribute('aria-pressed', String(flagMode));
    statusOutput.textContent = flagMode
      ? strings.flagModeOn
      : strings.flagModeOff;
  });

  find<HTMLButtonElement>('[data-restart]').addEventListener('click', restart);
  againButton.addEventListener('click', () => {
    restart();
    // O botão some junto com o painel; o foco volta ao tabuleiro.
    buttons[active]!.focus();
  });

  // Os botões nascem desativados, para não haver clique sem resposta.
  for (const button of buttons) button.disabled = false;
  render();
}
