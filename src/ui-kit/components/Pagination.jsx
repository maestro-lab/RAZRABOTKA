function range(page, total, siblings) {
  const first = 1, last = total;
  const start = Math.max(page - siblings, first + 1);
  const end = Math.min(page + siblings, last - 1);
  const out = [first];
  if (start > first + 1) out.push("dots-l");
  for (let i = start; i <= end; i++) out.push(i);
  if (end < last - 1) out.push("dots-r");
  if (last > first) out.push(last);
  return out;
}

export default function Pagination({ page, totalPages, onChange, siblings = 1 }) {
  if (totalPages <= 1) return null;
  const go = (p) => onChange(Math.min(Math.max(p, 1), totalPages));
  return (
    <nav className="pagination" aria-label="Пагинация">
      <button className="pagination__btn" disabled={page === 1} onClick={() => go(page - 1)}>←</button>
      {range(page, totalPages, siblings).map((item) =>
        typeof item === "string" ? (
          <span key={item} className="pagination__dots">…</span>
        ) : (
          <button key={item}
            className={`pagination__btn ${item === page ? "pagination__btn--active" : ""}`}
            aria-current={item === page ? "page" : undefined}
            onClick={() => go(item)}>{item}</button>
        )
      )}
      <button className="pagination__btn" disabled={page === totalPages} onClick={() => go(page + 1)}>→</button>
    </nav>
  );
}
