import { useState, useEffect } from "react";

export default function ItemForm({ onSubmit, editingItem, onCancelEdit, inputRef }) {
  const [nama, setNama] = useState("");
  const [harga, setHarga] = useState("");
  const [kategori, setKategori] = useState("elektronik");

  useEffect(() => {
    if (editingItem) {
      setNama(editingItem.nama);
      setHarga(String(editingItem.harga));
      setKategori(editingItem.kategori || "umum");
    } else {
      setNama("");
      setHarga("");
      setKategori("elektronik");
    }
  }, [editingItem]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!nama.trim() || !harga) return;

    onSubmit({
      nama: nama.trim(),
      harga: Number(harga),
      kategori,
    });

    if (!editingItem) {
      setNama("");
      setHarga("");
      setKategori("elektronik");
    }
  };

  return (
    <div className="studio-panel form-panel" id="studio-manage">
      <span className="section-kicker">
        {editingItem ? "UPDATE ITEM" : "CREATE ITEM"}
      </span>
      <h2 className="serif-heading">
        {editingItem ? "Refine product details." : "We design meaningful collections."}
      </h2>
      <p className="panel-desc">
        {editingItem
          ? "Perbarui nama, harga, atau kategori produk pilihanmu secara langsung ke database."
          : "Tambahkan item baru ke katalog. Setiap entri tersimpan permanen di MongoDB Atlas."}
      </p>

      <form onSubmit={handleSubmit} className="editorial-form">
        <div className="field-row">
          <label>PRODUCT NAME</label>
          <input
            ref={inputRef}
            type="text"
            placeholder="e.g. MacBook Air Rose Gold"
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            required
          />
        </div>

        <div className="field-split">
          <div className="field-row">
            <label>PRICE (IDR)</label>
            <input
              type="number"
              min="0"
              placeholder="8500000"
              value={harga}
              onChange={(e) => setHarga(e.target.value)}
              required
            />
          </div>

          <div className="field-row">
            <label>CATEGORY</label>
            <select value={kategori} onChange={(e) => setKategori(e.target.value)}>
              <option value="elektronik">Elektronik</option>
              <option value="aksesoris">Aksesoris</option>
              <option value="fashion">Fashion</option>
              <option value="umum">Umum</option>
            </select>
          </div>
        </div>

        <div className="editorial-actions">
          <button type="submit" className="btn-editorial-submit">
            <span>{editingItem ? "SAVE CHANGES" : "PUBLISH TO CATALOG"}</span>
            <span>→</span>
          </button>
          {editingItem && (
            <button type="button" className="btn-editorial-cancel" onClick={onCancelEdit}>
              CANCEL
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
