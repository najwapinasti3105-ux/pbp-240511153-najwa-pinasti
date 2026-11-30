import { useState, useEffect, useRef } from "react";
import Navbar from "./components/Navbar";
import ItemForm from "./components/ItemForm";
import ItemList from "./components/ItemList";
import "./App.css";

const API_URL = "http://localhost:3000/api/items";

export default function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingItem, setEditingItem] = useState(null);
  const nameInputRef = useRef(null);

  const fetchItems = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(API_URL);
      const json = await res.json();
      if (json.sukses) {
        setItems(json.data);
      } else {
        setError(json.pesan || "Gagal memuat data katalog.");
      }
    } catch (err) {
      setError("Server back-end belum aktif (pastikan Express berjalan di port 3000).");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const focusForm = () => {
    const el = document.getElementById("studio-manage");
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => nameInputRef.current?.focus(), 350);
  };

  const handleSave = async (formData) => {
    setError(null);
    try {
      const url = editingItem ? `${API_URL}/${editingItem._id}` : API_URL;
      const method = editingItem ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const json = await res.json();
      if (json.sukses) {
        setEditingItem(null);
        fetchItems();
      } else {
        setError(json.pesan);
      }
    } catch (err) {
      setError("Gagal menyimpan perubahan ke MongoDB.");
    }
  };

  const handleDelete = async (id) => {
    setError(null);
    try {
      const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      const json = await res.json();
      if (json.sukses) {
        if (editingItem && editingItem._id === id) setEditingItem(null);
        fetchItems();
      } else {
        setError(json.pesan);
      }
    } catch (err) {
      setError("Gagal menghapus item.");
    }
  };

  const countByCat = (cat) =>
    items.filter((i) => (i.kategori || "umum").toLowerCase() === cat).length;

  return (
    <div className="obsidian-backdrop">
      {/* Ambient Outer Light Streaks */}
      <div className="ambient-ribbon ribbon-top" aria-hidden="true"></div>
      <div className="ambient-ribbon ribbon-bottom" aria-hidden="true"></div>

      {/* Main Luminous Framed Card */}
      <div className="luminous-frame">
        <Navbar totalItems={items.length} onStartClick={focusForm} />

        {/* Blush Editorial Body */}
        <main className="blush-body">
          {error && <div className="studio-error">{error}</div>}

          {/* Two-Column Split Section (Form Left + Categories Right) */}
          <section className="dual-panels">
            <ItemForm
              onSubmit={handleSave}
              editingItem={editingItem}
              onCancelEdit={() => setEditingItem(null)}
              inputRef={nameInputRef}
            />

            <div className="studio-panel capabilities-panel" id="categories">
              <span className="section-kicker">WHAT WE CURATE</span>

              <div className="capability-list">
                <div className="cap-item">
                  <div className="cap-icon">⌂</div>
                  <div>
                    <h4>Elektronik ({countByCat("elektronik")})</h4>
                    <p>Perangkat komputasi, laptop, dan gadget pilihan berkualitas tinggi.</p>
                  </div>
                </div>

                <div className="cap-item">
                  <div className="cap-icon">◇</div>
                  <div>
                    <h4>Aksesoris ({countByCat("aksesoris")})</h4>
                    <p>Pelengkap estetis yang dirancang untuk menunjang produktivitas harian.</p>
                  </div>
                </div>

                <div className="cap-item">
                  <div className="cap-icon">&lt;/&gt;</div>
                  <div>
                    <h4>Fashion ({countByCat("fashion")})</h4>
                    <p>Koleksi gaya modern dengan kurasi desain minimalis dan elegan.</p>
                  </div>
                </div>

                <div className="cap-item">
                  <div className="cap-icon">☊</div>
                  <div>
                    <h4>Umum ({countByCat("umum")})</h4>
                    <p>Berbagai produk kebutuhan esensial dengan pembaruan stok real-time.</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Recent Work / Catalog Gallery Section */}
          <section className="gallery-section" id="catalog-grid">
            <div className="gallery-header">
              <span className="section-kicker">RECENT CATALOG</span>
              <button type="button" className="view-all-btn" onClick={fetchItems}>
                REFRESH PROJECTS →
              </button>
            </div>

            <ItemList
              items={items}
              loading={loading}
              onEdit={(item) => {
                setEditingItem(item);
                focusForm();
              }}
              onDelete={handleDelete}
            />
          </section>

          {/* Bottom Pink CTA Banner */}
          <footer className="cta-banner" id="footer-cta">
            <div className="cta-left">
              <span className="sparkle-icon">✧</span>
              <p>
                Let’s curate something
                <br />
                extraordinary together.
              </p>
            </div>
            <div className="cta-right">
              <span className="student-credit">Najwa Pinasti • 240511153</span>
              <button type="button" className="btn-rose-pill" onClick={focusForm}>
                <span>NEW ENTRY</span>
                <span className="arrow">→</span>
              </button>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}
