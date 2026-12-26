// Filter kategori produk
const tombolFilter = document.querySelectorAll('.btn-filter');
const daftarProduk = document.querySelectorAll('.produk-item');

tombolFilter.forEach(function (tombol) {
  tombol.addEventListener('click', function () {
    tombolFilter.forEach(function (btn) {
      btn.classList.remove('aktif');
    });
    tombol.classList.add('aktif');

    const kategoriDipilih = tombol.dataset.kategori;
    console.log('Kategori dipilih:', kategoriDipilih);

    daftarProduk.forEach(function (produk) {
      if (kategoriDipilih === 'semua' || produk.dataset.kategori === kategoriDipilih) {
        produk.hidden = false;
      } else {
        produk.hidden = true;
      }
    });
  });
});

// Menghitung total otomatis
const ringkasanTeks = document.querySelector('#ringkasan-teks');
const btnLanjut = document.querySelector('#btn-lanjut');

function hitungPesanan() {
  let totalHarga = 0;
  let totalItem = 0;
  const items = [];

  daftarProduk.forEach(function (produk) {
    const qtyEl = produk.querySelector('.nilai-qty');
    const jumlah = Number(qtyEl.dataset.qty);

    if (jumlah > 0) {
      const nama = produk.dataset.nama;
      const harga = Number(produk.dataset.harga);
      const satuan = produk.dataset.satuan;
      const subtotal = harga * jumlah;

      totalHarga += subtotal;
      totalItem += jumlah;
      items.push({ nama, jumlah, satuan, subtotal });
    }
  });

  if (ringkasanTeks) {
    ringkasanTeks.innerHTML =
      'Total sementara: <strong>Rp' +
      totalHarga.toLocaleString('id-ID') +
      '</strong> (' + totalItem + ' item)';
  }

  return { totalHarga, totalItem, items };
}

daftarProduk.forEach(function (produk) {
  const btnKurang = produk.querySelector('.btn-kurang');
  const btnTambah = produk.querySelector('.btn-tambah');
  const qtyEl = produk.querySelector('.nilai-qty');

  if (btnKurang && btnTambah && qtyEl) {
    btnTambah.addEventListener('click', function () {
      const sekarang = Number(qtyEl.dataset.qty);
      qtyEl.dataset.qty = sekarang + 1;
      qtyEl.textContent = sekarang + 1;
      hitungPesanan();
    });

    btnKurang.addEventListener('click', function () {
      const sekarang = Number(qtyEl.dataset.qty);
      if (sekarang > 0) {
        qtyEl.dataset.qty = sekarang - 1;
        qtyEl.textContent = sekarang - 1;
        hitungPesanan();
      }
    });
  }
});

if (btnLanjut) {
  btnLanjut.addEventListener('click', function () {
    const hasil = hitungPesanan();
    if (hasil.totalItem === 0) {
      alert('Pilih minimal 1 sayur terlebih dahulu.');
      return;
    }

    localStorage.setItem('pesanan_alteagrow_json', JSON.stringify(hasil));
    window.location.href = 'pesan.html';
  });
}

// Menampilkan ringkasan otomatis di form
const daftarRingkasan = document.querySelector('#daftar-ringkasan');
const totalRingkasan = document.querySelector('#total-ringkasan');
const inputPesanOrder = document.querySelector('#pesan_order');

if (daftarRingkasan && totalRingkasan && inputPesanOrder) {
  const data = localStorage.getItem('pesanan_alteagrow_json');

  if (data) {
    const pesanan = JSON.parse(data);
    daftarRingkasan.innerHTML = '';
    let teksPesan = '';

    pesanan.items.forEach(function (item) {
        const li = document.createElement('li');
        li.textContent = item.nama + ' (' + item.jumlah + ' ' + item.satuan + ') - Rp' + item.subtotal.toLocaleString('id-ID');
        daftarRingkasan.appendChild(li);
        teksPesan += li.textContent + '\n';
    });

    const totalTeks = 'Rp' + pesanan.totalHarga.toLocaleString('id-ID');
    totalRingkasan.textContent = totalTeks;
    inputPesanOrder.value = teksPesan + 'Total Pembayaran: ' + totalTeks;
  }
}