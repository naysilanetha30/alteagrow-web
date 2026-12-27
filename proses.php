<?php
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    header("Allow: POST");
    http_response_code(405);
    exit("Gunakan form untuk mengirim pesanan.");
}

$nama    = $_POST["nama"] ?? "";
$telepon = $_POST["telepon"] ?? "";
$alamat  = $_POST["alamat"] ?? "";
$pesan   = $_POST["pesan"] ?? "";

if (
    !is_string($nama) ||
    !is_string($telepon) ||
    !is_string($alamat) ||
    !is_string($pesan)
) {
    http_response_code(400);
    exit("Semua isian harus berupa teks.");
}

$nama    = trim($nama);
$telepon = trim($telepon);
$alamat  = trim($alamat);
$pesan   = trim($pesan);

$errors = [];

if ($nama === "" || mb_strlen($nama, "UTF-8") > 80) {
    $errors[] = "Nama wajib diisi, maksimal 80 karakter.";
}

if ($telepon === "" || mb_strlen($telepon, "UTF-8") > 20) {
    $errors[] = "Nomor telepon wajib diisi, maksimal 20 karakter.";
}

if ($alamat === "" || mb_strlen($alamat, "UTF-8") > 250) {
    $errors[] = "Alamat wajib diisi, maksimal 250 karakter.";
}

if ($pesan === "" || mb_strlen($pesan, "UTF-8") > 500) {
    $errors[] = "Daftar pesanan wajib diisi (pilih minimal 1 sayur dari katalog).";
}

if ($errors) {
    http_response_code(422);
}
?>
<!doctype html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Konfirmasi Pesanan - Alteagrow</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
    <header>
        <div class="container header-dalam">
            <h1>Alteagrow</h1>
        </div>
    </header>

    <main class="container">
        <section class="kartu">
            <?php if ($errors): ?>
                <h2>Periksa kembali isian</h2>
                <ul>
                    <?php foreach ($errors as $error): ?>
                        <li><?= htmlspecialchars($error, ENT_QUOTES | ENT_SUBSTITUTE, "UTF-8") ?></li>
                    <?php endforeach; ?>
                </ul>
            <?php else: ?>
                <h2>Pesanan berhasil diterima</h2>
                <p>Nama: <?= htmlspecialchars($nama, 
                    ENT_QUOTES | ENT_SUBSTITUTE, "UTF-8") ?></p>
                <p>No. Telepon: <?= htmlspecialchars($telepon,
                    ENT_QUOTES | ENT_SUBSTITUTE, "UTF-8") ?></p>
                <p>Alamat: <?= htmlspecialchars($alamat,
                    ENT_QUOTES | ENT_SUBSTITUTE, "UTF-8") ?></p>
                <h2>Rincian Pesanan</h2>
                <p class="pesan"><?= htmlspecialchars($pesan,
                    ENT_QUOTES | ENT_SUBSTITUTE, "UTF-8") ?></p>
                <p>Data hanya ditampilkan, tidak disimpan permanen.</p>
            <?php endif;?>
        
            <a href="index.html">Kembali ke beranda</a>
        </section>
    </main>
</body>
</html> 

