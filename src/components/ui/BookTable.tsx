export interface BookRow {
  id: number;
  judul: string;
  stok: number;
}

interface BookTableProps {
  books: readonly BookRow[];
  changedIds?: ReadonlySet<number>;
}

/** Tabel stok buku untuk panel Data di Live Preview. */
export function BookTable({ books, changedIds }: BookTableProps) {
  return (
    <table className="data-table">
      <caption className="sr-only">Stok buku saat ini</caption>
      <thead>
        <tr>
          <th scope="col">ID</th>
          <th scope="col">Judul</th>
          <th scope="col" className="data-table__stock">
            Stok
          </th>
        </tr>
      </thead>
      <tbody>
        {books.map((book) => {
          const changed = changedIds?.has(book.id) ?? false;
          return (
            <tr key={book.id}>
              <td className="data-table__id">{book.id}</td>
              <td>{book.judul}</td>
              <td className="data-table__stock">
                <span className={`data-stock${changed ? " data-stock--changed" : ""}`}>
                  <span className="tabular">{book.stok}</span>
                  {book.stok === 0 ? <span className="data-stock__empty">Habis</span> : null}
                </span>
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
