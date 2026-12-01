const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'data.json');

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const DEFAULT_MENU = [
  { id: 'sc1', category: 'Signature Coffee', name: 'Butterscotch Salted Latte', price: 22000, desc: 'Espresso signature dengan sirup butterscotch gurih dan susu creamy.', customType: 'drink', available: true },
  { id: 'sc2', category: 'Signature Coffee', name: 'Salted Caramel Latte', price: 20000, desc: 'Perpaduan kopi susu lembut dengan saus karamel asin khas.', customType: 'drink', available: true },
  { id: 'sc3', category: 'Signature Coffee', name: 'Butter Cream Latte', price: 21000, desc: 'Kopi susu dengan lapisan butter cream lembut di atasnya.', customType: 'drink', available: true },
  { id: 'sc4', category: 'Signature Coffee', name: 'Kopi Susu Gula Aren', price: 20000, desc: 'Kopi susu favorit dengan manis legit gula aren asli.', customType: 'drink', available: true },
  { id: 'sc5', category: 'Signature Coffee', name: 'Americano', price: 16000, desc: 'Espresso hitam murni yang menyegarkan.', customType: 'drink', available: true },

  { id: 'cc1', category: 'Classic Coffee', name: 'Indocafe Coffeemix', price: 6000, desc: 'Kopi instan klasik favorit nongkrong.', customType: 'drink', available: true },
  { id: 'cc2', category: 'Classic Coffee', name: 'Kopi Luwak', price: 7000, desc: 'Kopi luwak white koffie nikmat.', customType: 'drink', available: true },
  { id: 'cc3', category: 'Classic Coffee', name: 'Good Day Cappucino', price: 8000, desc: 'Cappucino dengan taburan choco granule.', customType: 'drink', available: true },
  { id: 'cc4', category: 'Classic Coffee', name: 'Good Day Freeze', price: 8000, desc: 'Kopi dingin menyegarkan.', customType: 'drink', available: true },
  { id: 'cc5', category: 'Classic Coffee', name: 'Kopi Kapal Api', price: 6000, desc: 'Kopi hitam tubruk mantap.', customType: 'drink', available: true },
  { id: 'cc6', category: 'Classic Coffee', name: 'ABC Kopi Susu', price: 6000, desc: 'Kopi hitam berpadu susu manis pas.', customType: 'drink', available: true },

  { id: 't1', category: 'Tea', name: 'Ice Tea', price: 5000, desc: 'Es teh manis segar pelepas dahaga.', customType: 'tea', available: true },
  { id: 't2', category: 'Tea', name: 'Matcha Latte', price: 20000, desc: 'Teh hijau matcha Jepang creamy berpadu susu segar.', customType: 'drink', available: true },

  { id: 's1', category: 'Sides', name: 'French Fries', price: 13000, desc: 'Kentang goreng renyah disajikan hangat dengan saus.', customType: 'side', available: true },
  { id: 's2', category: 'Sides', name: 'Dimsum', price: 20000, desc: 'Dimsum ayam lembut lengkap dengan saus sambal.', customType: 'side', available: true },
  { id: 's3', category: 'Sides', name: 'Cireng Crispy', price: 15000, desc: 'Cireng renyah di luar kenyal di dalam dengan bumbu rujak.', customType: 'side', available: true },

  { id: 'f1', category: 'Food', name: 'Indomie Goreng Biasa', price: 12000, desc: 'Indomie goreng klasik lengkap dengan bawang goreng.', customType: 'food', available: true },
  { id: 'f2', category: 'Food', name: 'Indomie Goreng Keju', price: 15000, desc: 'Indomie goreng dengan taburan keju parut melimpah.', customType: 'food', available: true },
  { id: 'f3', category: 'Food', name: 'Indomie Goreng Telur Sambal Matah', price: 18000, desc: 'Indomie goreng, telur, dan siraman sambal matah segar.', customType: 'food', available: true },
  { id: 'f4', category: 'Food', name: 'Indomie Goreng Spesial', price: 20000, desc: 'Lengkap dengan telur, kornet, dan keju.', customType: 'food', available: true },
  { id: 'f5', category: 'Food', name: 'Indomie Rebus Biasa', price: 12000, desc: 'Indomie kuah hangat pas untuk malam hari.', customType: 'food', available: true },
  { id: 'f6', category: 'Food', name: 'Indomie Rebus Keju', price: 15000, desc: 'Indomie rebus gurih dengan topping keju.', customType: 'food', available: true },
  { id: 'f7', category: 'Food', name: 'Indomie Rebus Sambal Matah', price: 18000, desc: 'Indomie kuah pedas segar dengan sambal matah.', customType: 'food', available: true },
  { id: 'f8', category: 'Food', name: 'Indomie Rebus Spesial', price: 20000, desc: 'Indomie kuah spesial lengkap dengan telur, kornet, dan keju.', customType: 'food', available: true },
];

function loadStore() {
  if (!fs.existsSync(DATA_FILE)) {
    const initial = { menu: DEFAULT_MENU, orders: [] };
    fs.writeFileSync(DATA_FILE, JSON.stringify(initial, null, 2));
    return initial;
  }
  try {
    const parsed = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
    return {
      menu: Array.isArray(parsed.menu) && parsed.menu.length ? parsed.menu : DEFAULT_MENU,
      orders: Array.isArray(parsed.orders) ? parsed.orders : [],
    };
  } catch (err) {
    console.error('Gagal membaca data.json:', err);
    return { menu: DEFAULT_MENU, orders: [] };
  }
}

function saveStore(store) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(store, null, 2));
}

app.get('/api/menu', (req, res) => {
  const store = loadStore();
  res.json(store.menu);
});

app.patch('/api/menu/:id/stock', (req, res) => {
  const store = loadStore();
  const item = store.menu.find((m) => m.id === req.params.id);
  if (!item) return res.status(404).json({ error: 'Menu tidak ditemukan' });

  item.available = typeof req.body.available === 'boolean' ? req.body.available : !item.available;
  saveStore(store);
  res.json(item);
});

app.get('/api/orders', (req, res) => {
  const store = loadStore();
  res.json(store.orders);
});

app.post('/api/orders', (req, res) => {
  const { id, table, customer, items, total, method, status, createdAt } = req.body;
  if (!table || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'Data pesanan tidak lengkap' });
  }

  const store = loadStore();
  const newOrder = {
    id: id || 'MK-' + Math.floor(100 + Math.random() * 900),
    table: String(table).padStart(2, '0'),
    customer: customer || `Pelanggan Meja ${table}`,
    items,
    total: Number(total) || 0,
    method: method || 'QRIS',
    status: status || 'MENUNGGU_KONFIRMASI_QRIS',
    timestamp: Date.now(),
    createdAt: createdAt || new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
  };

  store.orders.unshift(newOrder);
  saveStore(store);
  res.status(201).json(newOrder);
});

app.patch('/api/orders/:id/status', (req, res) => {
  const { status } = req.body;
  if (!status) return res.status(400).json({ error: 'Status wajib diisi' });

  const store = loadStore();
  const order = store.orders.find((o) => o.id === req.params.id);
  if (!order) return res.status(404).json({ error: 'Pesanan tidak ditemukan' });

  order.status = status;
  saveStore(store);
  res.json(order);
});

app.listen(PORT, () => {
  console.log(`Server Mampir Kasblank berjalan di http://localhost:${PORT}`);
});