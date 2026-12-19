import { PROJECT } from "../../data/project";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <span className="site-footer__group">Kelompok {PROJECT.group}</span>
      <span aria-hidden="true">/</span>
      <span className="site-footer__note">{PROJECT.footerNote}</span>
    </footer>
  );
}
