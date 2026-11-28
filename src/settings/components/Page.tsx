import type { ReactNode } from 'react';
import './page.css';

export function Page({ title, description, children }: { title: string; description?: string; children: ReactNode }) {
  return (
    <div className="page">
      <header className="page-head">
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </header>
      {children}
    </div>
  );
}

/** Bloco de ajustes relacionados, com título opcional */
export function Group({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <section className="group">
      {title && <h2 className="group-title">{title}</h2>}
      <div className="group-body">{children}</div>
    </section>
  );
}

interface RowProps {
  title: string;
  hint?: ReactNode;
  /** Controle embaixo do título, para controles largos (cores, listas) */
  stacked?: boolean;
  disabled?: boolean;
  children: ReactNode;
}

export function Row({ title, hint, stacked, disabled, children }: RowProps) {
  return (
    <div className="row" data-stacked={stacked || undefined} data-disabled={disabled || undefined}>
      <div className="row-text">
        <span className="row-title">{title}</span>
        {hint && <span className="row-hint">{hint}</span>}
      </div>
      <div className="row-control">{children}</div>
    </div>
  );
}

/** Área de prévia ao vivo no topo das páginas de aparência e mouse */
export function Preview({ children, caption }: { children: ReactNode; caption?: string }) {
  return (
    <figure className="preview">
      <div className="preview-stage">{children}</div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
