
const express = require("express");
const app = express();

app.use(express.json());

// Data sementara
let items = [
  { id: 1, nama: "Laptop", harga: 8000000 },
  { id: 2, nama: "Mouse", harga: 150000 }
];

let nextId = 3;

// 1. GET semua item
app.get("/api/items", (req, res) => {
  res.json({
    sukses: true,
    data: items
  });
});

// 2. GET item berdasarkan ID
app.get("/api/items/:id", (req, res) => {
  const item = items.find(i => i.id === parseInt(req.params.id));

  if (!item) {
    return res.status(404).json({
      sukses: false,
      pesan: "Item tidak ditemukan"
    });
  }

  res.json({
    sukses: true,
    data: item
  });
});

// 3. POST menambahkan item
app.post("/api/items", (req, res) => {
  const { nama, harga } = req.body;

  if (!nama || harga === undefined || harga === null) {
    return res.status(400).json({
      sukses: false,
      pesan: "Nama dan harga wajib diisi"
    });
  }

  const itemBaru = {
    id: nextId++,
    nama,
    harga
  };

  items.push(itemBaru);

  res.status(201).json({
    sukses: true,
    data: itemBaru
  });
});

// 4. PUT mengubah item
app.put("/api/items/:id", (req, res) => {
  const item = items.find(i => i.id === parseInt(req.params.id));

  if (!item) {
    return res.status(404).json({
      sukses: false,
      pesan: "Item tidak ditemukan"
    });
  }

  const { nama, harga } = req.body;

  if (nama !== undefined) item.nama = nama;
  if (harga !== undefined) item.harga = harga;

  res.json({
    sukses: true,
    data: item
  });
});

// 5. DELETE menghapus item
app.delete("/api/items/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const item = items.find(i => i.id === id);

  if (!item) {
    return res.status(404).json({
      sukses: false,
      pesan: "Item tidak ditemukan"
    });
  }

  items = items.filter(i => i.id !== id);

  res.json({
    sukses: true,
    pesan: "Item berhasil dihapus"
  });
});

// Menjalankan server
app.listen(3000, () => {
  console.log("Server berjalan di http://localhost:3000");
});
