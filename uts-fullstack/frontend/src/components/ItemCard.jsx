export default function ItemCard({ item, onEdit, onDelete }) {
  const formatRupiah = (angka) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(angka);

  return (
    <article className="gallery-card">
      <div className="gallery-visual">
        <div className="silk-dune"></div>
        <div className="glass-pedestal">
          <span className="gallery-badge">{item.kategori || "umum"}</span>
        </div>
      </div>

      <div className="gallery-body">
        <h3>{item.nama}</h3>
        <p className="gallery-price">{formatRupiah(item.harga)}</p>

        <div className="gallery-actions">
          <button type="button" className="link-action" onClick={() => onEdit(item)}>
            EDIT
          </button>
          <span className="dot-sep">•</span>
          <button
            type="button"
            className="link-action danger"
            onClick={() => onDelete(item._id)}
          >
            DELETE
          </button>
        </div>
      </div>
    </article>
  );
}
