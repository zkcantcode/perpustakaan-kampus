import { useId, useState, type ReactNode } from "react";
import { Minus, Plus } from "lucide-react";

interface AccordionProps {
  title: ReactNode;
  children: ReactNode;
  defaultOpen?: boolean;
}

/** Akordeon ringkasan proyek: ikon plus/minus, animasi tinggi grid halus, ARIA lengkap. */
export function Accordion({ title, children, defaultOpen = false }: AccordionProps) {
  const [open, setOpen] = useState(defaultOpen);
  const baseId = useId();
  const buttonId = `${baseId}-button`;
  const panelId = `${baseId}-panel`;

  return (
    <div className="accordion">
      <button
        id={buttonId}
        type="button"
        className="accordion__trigger"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
      >
        <span>{title}</span>
        <span className="accordion__icon" data-open={open} aria-hidden="true">
          <span className="accordion__glyph accordion__glyph--plus">
            <Plus size={18} strokeWidth={2} />
          </span>
          <span className="accordion__glyph accordion__glyph--minus">
            <Minus size={18} strokeWidth={2} />
          </span>
        </span>
      </button>
      <div className="accordion__wrap" data-open={open}>
        <div id={panelId} role="region" aria-labelledby={buttonId} className="accordion__panel">
          <div className="accordion__content">{children}</div>
        </div>
      </div>
    </div>
  );
}
