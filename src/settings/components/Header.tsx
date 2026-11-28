interface Props {
  paused: boolean;
  onPausedChange: (paused: boolean) => void;
}

export function Header({ paused, onPausedChange }: Props) {
  return (
    <header className="header">
      <div className="brand">
        <span className="brand-mark" aria-hidden>
          K
        </span>
        <h1>Keys Visualization</h1>
      </div>
      <label className="status" data-paused={paused || undefined}>
        <span className="status-dot" aria-hidden />
        <span>{paused ? 'Pausado' : 'Mostrando teclas'}</span>
        <input
          type="checkbox"
          role="switch"
          className="switch"
          checked={!paused}
          onChange={(e) => onPausedChange(!e.target.checked)}
          aria-label="Mostrar teclas na tela"
        />
      </label>
    </header>
  );
}
