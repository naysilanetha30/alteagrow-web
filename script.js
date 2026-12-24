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