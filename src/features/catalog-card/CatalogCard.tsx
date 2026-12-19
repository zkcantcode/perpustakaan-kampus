import type { CSSProperties } from "react";
import { createSession, formatBookTable } from "../../lib/library-engine";

const seed = createSession();
const seedBooks = seed.judulBuku.map((judul, index) => ({
  id: index + 1,
  judul,
  stok: seed.stokBuku[index],
}));
const tableLines = formatBookTable(
  seedBooks.map((book) => book.id),
  seed.judulBuku,
  seed.stokBuku,
);

/**
 * Mockup terminal hero: panel datar bergaris 1px tanpa bayangan dan tanpa miring.
 * Isi tabel dihasilkan oleh formatBookTable yang sama dengan Live Preview.
 */
export function CatalogCard() {
  return (
    <figure className="catalog-wrap">
      <article className="catalog-card" aria-labelledby="catalog-card-title">
        <h2 id="catalog-card-title" className="sr-only">
          Katalog buku Perpustakaan Kampus
        </h2>
        <div className="catalog-card__bar" aria-hidden="true">
          <span className="catalog-card__dots">
            <i />
            <i />
            <i />
          </span>
          <span className="catalog-card__file">perpustakaan.py</span>
          <span className="catalog-card__tag">Katalog buku</span>
        </div>
        <div className="catalog-card__table" aria-hidden="true">
          {tableLines.map((line, index) => {
            const isBookRow = index >= 3 && index < tableLines.length - 1;
            return (
              <span
                key={index}
                className={`catalog-card__line${isBookRow ? " catalog-card__line--book" : ""}`}
                style={{ "--line-i": index } as CSSProperties}
              >
                {line}
              </span>
            );
          })}
          <span
            className="catalog-card__line catalog-card__line--prompt"
            style={{ "--line-i": tableLines.length } as CSSProperties}
          >
            <span className="catalog-card__prompt-sign">&gt;</span>
            <span className="catalog-card__cursor" />
          </span>
          <span className="catalog-card__line catalog-card__line--extra"> </span>
        </div>

        <table className="sr-only">
          <caption>Katalog buku Perpustakaan Kampus</caption>
          <thead>
            <tr>
              <th scope="col">ID</th>
              <th scope="col">Judul</th>
              <th scope="col">Stok</th>
            </tr>
          </thead>
          <tbody>
            {seedBooks.map((book) => (
              <tr key={book.id}>
                <td>{book.id}</td>
                <td>{book.judul}</td>
                <td>{book.stok}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </article>
      <figcaption className="catalog-caption">
        Output menu Cari buku dengan kolom pencarian kosong. Tabel dicetak oleh fungsi yang
        sama dengan Live Preview.
      </figcaption>
    </figure>
  );
}
