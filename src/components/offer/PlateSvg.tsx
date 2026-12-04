export function PlateSvg({ className, labels }: { className?: string; labels?: boolean }) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      role="img"
      aria-label="Plato: mitad verduras, un cuarto proteína, un cuarto carbohidrato"
    >
      <circle cx="100" cy="100" r="96" className="fill-card stroke-border" strokeWidth="4" />
      <path d="M100 100 L100 18 A82 82 0 0 0 100 182 Z" className="fill-primary" />
      <path d="M100 100 L100 18 A82 82 0 0 1 182 100 Z" className="fill-coral" />
      <path d="M100 100 L182 100 A82 82 0 0 1 100 182 Z" className="fill-sun" />
      {labels && (
        <g className="fill-primary-foreground" fontSize="12" fontWeight="600" textAnchor="middle">
          <text x="58" y="98">½ Verduras</text>
          <text x="140" y="68">¼ Proteína</text>
          <text x="140" y="140" className="fill-foreground">¼ Carbos</text>
        </g>
      )}
    </svg>
  );
}
