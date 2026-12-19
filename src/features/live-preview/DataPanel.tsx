import type { SessionState } from "../../lib/library-engine";
import { BookTable, type BookRow } from "../../components/ui/BookTable";

interface DataPanelProps {
  session: SessionState;
  changedIds: ReadonlySet<number>;
}

export function DataPanel({ session, changedIds }: DataPanelProps) {
  const books: BookRow[] = session.judulBuku.map((judul, index) => ({
    id: index + 1,
    judul,
    stok: session.stokBuku[index],
  }));

  const kartuList = Object.keys(session.namaLengkap);
  const totalPinjaman = kartuList.reduce(
    (total, kartu) => total + (session.pinjaman[kartu]?.length ?? 0),
    0,
  );

  return (
    <aside className="data-pane" aria-label="Data simulasi">
      <div className="data-section">
        <div className="data-heading">
          <span>Stok buku</span>
          <span className="data-heading__meta">
            {books.length} judul
          </span>
        </div>
        <BookTable books={books} changedIds={changedIds} />
      </div>

      <div className="data-section">
        <div className="data-heading">
          <span>Pinjaman per kartu</span>
          <span className="data-heading__meta">
            {totalPinjaman} pinjaman
          </span>
        </div>
        <div className="data-loans">
          {kartuList.map((kartu) => {
            const daftar = session.pinjaman[kartu] ?? [];
            return (
              <div key={kartu} className="data-loan-group">
                <div className="data-loan-group__name">
                  <span>{session.namaLengkap[kartu]}</span>
                  <span className="data-loan-group__id">{kartu}</span>
                </div>
                {daftar.length === 0 ? (
                  <p className="data-loan-group__empty">Belum meminjam buku apa pun.</p>
                ) : (
                  <ul className="data-loan-group__list">
                    {daftar.map((idBuku) => (
                      <li key={idBuku}>
                        <span className="tabular">{idBuku}</span> {session.judulBuku[idBuku - 1]}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
