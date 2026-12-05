export function Skeleton({ className = "", style, rounded = false }) {
  return (
    <span
      aria-hidden="true"
      className={`rg-skeleton${rounded ? " rg-skeleton--rounded" : ""}${className ? ` ${className}` : ""}`}
      style={style}
    />
  );
}

export function PageSkeleton({ admin = false }) {
  return (
    <div className={`rg-page-skeleton${admin ? " rg-page-skeleton--admin" : ""}`} role="status" aria-live="polite">
      <span className="rg-visually-hidden">Chargement de la page</span>
      <Skeleton className="rg-page-skeleton__eyebrow" />
      <Skeleton className="rg-page-skeleton__title" />
      <Skeleton className="rg-page-skeleton__line" />
      <Skeleton className="rg-page-skeleton__line rg-page-skeleton__line--short" />
      <div className="rg-page-skeleton__grid">
        <Skeleton className="rg-page-skeleton__card" />
        <Skeleton className="rg-page-skeleton__card" />
        <Skeleton className="rg-page-skeleton__card" />
      </div>
    </div>
  );
}

export function CardGridSkeleton({ count = 6, minHeight = 180, className = "" }) {
  return (
    <div className={`rg-skeleton-grid${className ? ` ${className}` : ""}`} role="status" aria-live="polite">
      <span className="rg-visually-hidden">Chargement du contenu</span>
      {Array.from({ length: count }, (_, index) => (
        <Skeleton key={index} className="rg-skeleton-card" style={{ minHeight }} />
      ))}
    </div>
  );
}

export function TableSkeleton({ rows = 5, columns = 4 }) {
  return (
    <div className="rg-table-skeleton" role="status" aria-live="polite">
      <span className="rg-visually-hidden">Chargement du tableau</span>
      {Array.from({ length: rows }, (_, row) => (
        <div className="rg-table-skeleton__row" key={row}>
          {Array.from({ length: columns }, (__, column) => (
            <Skeleton key={column} className={column === 0 ? "rg-table-skeleton__primary" : ""} />
          ))}
        </div>
      ))}
    </div>
  );
}
