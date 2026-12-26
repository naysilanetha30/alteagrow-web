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