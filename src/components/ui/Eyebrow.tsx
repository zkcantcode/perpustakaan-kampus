interface EyebrowProps {
  nomor?: string;
  label: string;
  className?: string;
}

/** Baris indeks section: kotak aksen + label mono `01 / CARA KERJA`. */
export function Eyebrow({ nomor, label, className }: EyebrowProps) {
  return (
    <p className={`eyebrow${className ? ` ${className}` : ""}`}>
      <span className="eyebrow__sq" aria-hidden="true" />
      <span className="eyebrow__group">
        {nomor ? (
          <>
            <span>{nomor}</span>
            <span aria-hidden="true">/</span>
          </>
        ) : null}
        <span>{label}</span>
      </span>
    </p>
  );
}
