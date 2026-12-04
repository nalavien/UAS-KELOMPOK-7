import * as readlineSync from "readline-sync";

// TIPE DATA DAN VARIABEL
// Menyimpan informasi menu tambahan.
interface MenuTambahan {
    nama: string;
    harga: number;
    jumlah: number;
}

// Menyimpan informasi pesanan pelanggan.
interface Pesanan {
    id: number;
    pelanggan: string;
    menu: string;
    level: number;
    topping: string;
    porsi: number;
    tambahan: MenuTambahan[];
    metode: string;
    kasir: number;
    subtotal: number;
    diskon: number;
    total: number;
    dibayar: number;
    kembalian: number;
}

// Variabel untuk mengontrol perulangan program.
let berjalan: boolean = true;

// Menentukan jumlah pilihan menu utama.
const jumlahMenu: number = 6;

// Array untuk menyimpan seluruh pesanan.
let daftarPesanan: Pesanan[] = [];

// Menentukan ID pesanan pertama.
let idBerikutnya: number = 1;

// Menyimpan daftar menu tambahan.
const daftarMenuTambahan: MenuTambahan[] = [
    { nama: "Tahu Goreng", harga: 1000, jumlah: 0 },
    { nama: "Tempe Goreng", harga: 1000, jumlah: 0 },
    { nama: "Es Teh", harga: 5000, jumlah: 0 },
    { nama: "Lemon Tea", harga: 5000, jumlah: 0 },
    { nama: "Air Mineral", harga: 3000, jumlah: 0 }
];

// MENU UTAMA
// Fungsi untuk menampilkan menu utama.
function tampilkanMenu(): void {
    console.log("\n======================================");
    console.log("       APLIKASI KASIR AYAM GOSIP");
    console.log("======================================");
    console.log("1. Tambah Pesanan");
    console.log("2. Lihat Pesanan");
    console.log("3. Ubah Pesanan");
    console.log("4. Hapus Pesanan");
    console.log("5. Cari Pesanan");
    console.log("6. Keluar");
    console.log("======================================");
}

// Fungsi untuk memvalidasi pilihan menu.
function validasiPilihan(pilihan: number): boolean {
    if (
        Number.isInteger(pilihan) &&
        pilihan >= 1 &&
        pilihan <= jumlahMenu
    ) {
        return true;
    } else {
        return false;
    }
}

// FUNGSI VALIDASI INPUT
// Fungsi untuk meminta input teks yang tidak kosong.
function inputTeks(pesan: string): string {
    let hasil: string = "";
    while (hasil.trim() === "") {
        hasil = readlineSync.question(pesan);
        if (hasil.trim() === "") {
            console.log("[!] Input tidak boleh kosong!");
        }
    }
    return hasil.trim();
}

// Fungsi untuk meminta input angka sesuai batas.
function inputAngka(
    pesan: string,
    minimal: number,
    maksimal: number
): number {
    let angka: number = 0;
    let valid: boolean = false;
    while (!valid) {
        const input: string = readlineSync.question(pesan);
        angka = Number(input);
        if (
            input.trim() === "" ||
            !Number.isInteger(angka) ||
            angka < minimal ||
            angka > maksimal
        ) {
            console.log(
                `[!] Masukkan angka ${minimal} sampai ${maksimal} dengan benar!`
            );
        } else {
            valid = true;
        }
    }
    return angka;
}

// FUNGSI PERHITUNGAN HARGA
// Fungsi untuk menghitung subtotal pesanan.
function hitungSubtotal(
    hargaMenu: number,
    biayaTopping: number,
    porsi: number,
    tambahan: MenuTambahan[]
): number {
    let subtotal: number = (hargaMenu + biayaTopping) * porsi;
    // Menghitung harga seluruh menu tambahan.
    for (const item of tambahan) {
        subtotal += item.harga * item.jumlah;
    }
    return subtotal;
}

// Fungsi untuk menghitung diskon 10%.
function hitungDiskon(subtotal: number): number {
    let diskon: number = 0;
    if (subtotal > 100000) {
        diskon = subtotal;
        diskon *= 10;
        diskon /= 100;
    }
    return diskon;
}

// Fungsi untuk menghitung total pembayaran.
function hitungTotal(subtotal: number, diskon: number): number {
    return subtotal - diskon;
}

// Fungsi untuk mengubah angka menjadi format Rupiah.
function formatRupiah(angka: number): string {
    return "Rp" + angka.toLocaleString("id-ID");
}

// FITUR CREATE / TAMBAH PESANAN
// Fungsi untuk menambahkan pesanan pelanggan.
function tambahPesanan(): void {
    console.log("\n======================================");
    console.log("             TAMBAH PESANAN");
    console.log("======================================");

    // Meminta nama pelanggan.
    const pelanggan: string = inputTeks("Nama pelanggan: ");

    // Menampilkan pilihan menu utama.
    console.log("\n--- PILIH MENU UTAMA ---");
    console.log("1. Ayam Gosip Hot - Rp18.000");
    console.log("2. Ayam Gosip Ori - Rp15.000");
    console.log("3. Ayam Goreng Gosip - Rp13.000");

    const pilihanMenu: number = inputAngka("Pilih menu (1-3): ", 1, 3);

    // Menyiapkan variabel menu.
    let menu: string = "";
    let hargaMenu: number = 0;
    let level: number = 0;
    let topping: string = "Tidak ada";
    let biayaTopping: number = 0;

    // Menentukan menu menggunakan switch.
    switch (pilihanMenu) {
        case 1: {
            menu = "Ayam Gosip Hot";
            hargaMenu = 18000;
            console.log("\n--- PILIH LEVEL PEDAS ---");
            console.log("1. Level 1");
            console.log("2. Level 2");
            console.log("3. Level 3 (+Rp2.000)");
            console.log("4. Level 4 (+Rp2.000)");
            level = inputAngka("Pilih level (1-4): ", 1, 4);
            // Level 3 dan 4 dikenakan biaya tambahan.
            if (level >= 3 && level <= 4) {
                biayaTopping = 2000;
            }
            topping = `Level ${level}`;
            break;
        }
        case 2: {
            menu = "Ayam Gosip Ori";
            hargaMenu = 15000;
            console.log("\n--- PILIH SAUS ---");
            console.log("1. Saus Keju (+Rp3.000)");
            console.log("2. Saus Mentai (+Rp2.000)");
            const pilihanSaus: number = inputAngka(
                "Pilih saus (1-2): ", 1, 2
            );
            if (pilihanSaus === 1) {
                topping = "Saus Keju";
                biayaTopping = 3000;
            } else {
                topping = "Saus Mentai";
                biayaTopping = 2000;
            }
            break;
        }
        case 3: {
            menu = "Ayam Goreng Gosip";
            hargaMenu = 13000;
            console.log("\n--- PILIH SAMBAL ---");
            console.log("1. Sambal Pedas Manis");
            console.log("2. Sambal Mentah");
            console.log("3. Sambal Terasi");
            const pilihanSambal: number = inputAngka(
                "Pilih sambal (1-3): ", 1, 3
            );
            switch (pilihanSambal) {
                case 1:
                    topping = "Sambal Pedas Manis";
                    break;
                case 2:
                    topping = "Sambal Mentah";
                    break;
                case 3:
                    topping = "Sambal Terasi";
                    break;
                default:
                    topping = "Tidak ada";
                    break;
            }
            break;
        }
        default:
            console.log("[!] Menu tidak tersedia!");
            return;
    }

    // Meminta jumlah porsi.
    const porsi: number = inputAngka(
        "\nJumlah porsi (1-100): ", 1, 100
    );

    // Meminta jumlah setiap menu tambahan.
    const tambahan: MenuTambahan[] = [];

    console.log("\n--- MENU TAMBAHAN ---");

    // Menampilkan daftar menu menggunakan for.
    for (let i = 0; i < daftarMenuTambahan.length; i++) {
        const menuTambahan = daftarMenuTambahan[i];
        // Memastikan data menu tersedia sebelum ditampilkan.
        if (menuTambahan !== undefined) {
            console.log(
                `${i + 1}. ${menuTambahan.nama} - ${formatRupiah(menuTambahan.harga)}`
            );
        }
    }

    // Mengulang input jumlah menu tambahan.
    for (const item of daftarMenuTambahan) {
        const jumlah: number = inputAngka(
            `Jumlah ${item.nama} (0 jika tidak membeli): `,
            0,
            100
        );
        // Menyimpan hanya tambahan yang dibeli.
        if (jumlah > 0) {
            tambahan.push({
                nama: item.nama,
                harga: item.harga,
                jumlah: jumlah
            });
        }
    }

    // Memilih metode pembayaran.
    console.log("\n--- METODE PEMBAYARAN ---");
    console.log("1. Cash");
    console.log("2. E-Wallet");

    const pilihanPembayaran: number = inputAngka(
        "Pilih pembayaran (1-2): ", 1, 2
    );

    let metode: string = "";
    let kasir: number = 0;

    // Menentukan kasir berdasarkan metode pembayaran.
    if (pilihanPembayaran === 1) {
        metode = "Cash";
        kasir = 1;
    } else {
        metode = "E-Wallet";
        kasir = 2;
    }

    // Menghitung subtotal, diskon, dan total.
    const subtotal: number = hitungSubtotal(
        hargaMenu,
        biayaTopping,
        porsi,
        tambahan
    );

    const diskon: number = hitungDiskon(subtotal);
    const total: number = hitungTotal(subtotal, diskon);

    // Menghitung uang yang dibayarkan dan kembalian pelanggan.
    let dibayar: number = total;
    let kembalian: number = 0;

    if (metode === "Cash") {
        console.log("\n--- PEMBAYARAN CASH ---");
        // Meminta uang pembayaran minimal sebesar total belanja.
        dibayar = inputAngka(
            "Masukkan uang yang dibayarkan: Rp",
            total,
            1000000000
        );
        // Menghitung kembalian dari uang pembayaran.
        kembalian = dibayar - total;
    } else {
        // Pembayaran E-Wallet tidak memiliki uang kembalian.
        dibayar = total;
        kembalian = 0;
    }

    // Membuat objek pesanan baru.
    const pesananBaru: Pesanan = {
        id: idBerikutnya,
        pelanggan: pelanggan,
        menu: menu,
        level: level,
        topping: topping,
        porsi: porsi,
        tambahan: tambahan,
        metode: metode,
        kasir: kasir,
        subtotal: subtotal,
        diskon: diskon,
        total: total,
        dibayar: dibayar,
        kembalian: kembalian
    };

    // Menyimpan data pesanan ke dalam array.
    daftarPesanan.push(pesananBaru);
    // Menaikkan ID untuk pesanan selanjutnya.
    idBerikutnya++;

    // Menampilkan rincian pesanan.
    console.log("\n======================================");
    console.log("       PESANAN BERHASIL DISIMPAN");
    console.log("======================================");
    console.log(`ID Pesanan       : ${pesananBaru.id}`);
    console.log(`Nama Pelanggan   : ${pesananBaru.pelanggan}`);
    console.log(`Menu             : ${pesananBaru.menu}`);
    console.log(`Topping          : ${pesananBaru.topping}`);
    console.log(`Jumlah Porsi     : ${pesananBaru.porsi}`);
    console.log("\nMenu Tambahan:");

    if (tambahan.length === 0) {
        console.log("- Tidak ada");
    } else {
        for (const item of tambahan) {
            console.log(
                `- ${item.nama} x${item.jumlah} = ${formatRupiah(item.harga * item.jumlah)}`
            );
        }
    }

    console.log("\n--- PEMBAYARAN ---");
    console.log(`Metode           : ${pesananBaru.metode}`);
    console.log(`Kasir            : Kasir ${pesananBaru.kasir}`);
    console.log(`Subtotal         : ${formatRupiah(subtotal)}`);
    console.log(`Diskon           : ${formatRupiah(diskon)}`);
    console.log(`Total Pembayaran : ${formatRupiah(total)}`);
    console.log(`Uang Dibayarkan  : ${formatRupiah(dibayar)}`);
    console.log(`Kembalian        : ${formatRupiah(kembalian)}`);
    console.log("======================================");
}

// FITUR READ / LIHAT PESANAN
// Fungsi untuk menampilkan rincian satu pesanan.
function tampilkanDetailPesanan(pesanan: Pesanan): void {
    console.log("\n======================================");
    console.log("            DETAIL PESANAN");
    console.log("======================================");
    console.log(`ID Pesanan       : ${pesanan.id}`);
    console.log(`Nama Pelanggan   : ${pesanan.pelanggan}`);
    console.log(`Menu             : ${pesanan.menu}`);
    console.log(`Topping          : ${pesanan.topping}`);
    console.log(`Jumlah Porsi     : ${pesanan.porsi}`);
    console.log("\nMenu Tambahan:");

    if (pesanan.tambahan.length === 0) {
        console.log("- Tidak ada");
    } else {
        for (const item of pesanan.tambahan) {
            console.log(
                `- ${item.nama} x${item.jumlah} = ${formatRupiah(item.harga * item.jumlah)}`
            );
        }
    }

    console.log("\n--- PEMBAYARAN ---");
    console.log(`Metode           : ${pesanan.metode}`);
    console.log(`Kasir            : Kasir ${pesanan.kasir}`);
    console.log(`Subtotal         : ${formatRupiah(pesanan.subtotal)}`);
    console.log(`Diskon           : ${formatRupiah(pesanan.diskon)}`);
    console.log(`Total Pembayaran : ${formatRupiah(pesanan.total)}`);
    console.log(`Uang Dibayarkan  : ${formatRupiah(pesanan.dibayar)}`);
    console.log(`Kembalian        : ${formatRupiah(pesanan.kembalian)}`);
    console.log("======================================");
}

// Fungsi untuk menampilkan seluruh pesanan dan detail berdasarkan ID.
function lihatPesanan(): void {
    console.log("\n======================================");
    console.log("          DAFTAR SELURUH PESANAN");
    console.log("======================================");

    // Memeriksa apakah data pesanan masih kosong.
    if (daftarPesanan.length === 0) {
        console.log("[INFO] Belum ada data pesanan yang tersimpan.");
        return;
    }

    // Menampilkan ringkasan setiap pesanan sambil menjumlahkan pendapatan.
    let totalPendapatan: number = 0;
    for (const p of daftarPesanan) {
        console.log(`ID Pesanan       : ${p.id}`);
        console.log(`Nama Pelanggan   : ${p.pelanggan}`);
        console.log(`Menu             : ${p.menu} (${p.topping})`);
        console.log(`Jumlah Porsi     : ${p.porsi}`);
        console.log(`Metode           : ${p.metode} (Kasir ${p.kasir})`);
        console.log(`Total Pembayaran : ${formatRupiah(p.total)}`);
        console.log("--------------------------------------");
        totalPendapatan += p.total;
    }

    // Menampilkan jumlah pesanan dan total pendapatan.
    console.log(`Jumlah Pesanan   : ${daftarPesanan.length} pesanan`);
    console.log(`Total Pendapatan : ${formatRupiah(totalPendapatan)}`);
    console.log("======================================");

    // Mengulang permintaan ID sampai pengguna menekan Enter.
    let lanjut: boolean = true;
    while (lanjut) {
        const input: string = readlineSync.question(
            "\nMasukkan ID pesanan untuk lihat detail (Enter untuk kembali): "
        );

        if (input.trim() === "") {
            lanjut = false;
        } else {
            const idCari: number = Number(input);
            // Mencari pesanan berdasarkan ID.
            const ditemukan: Pesanan | undefined = daftarPesanan.find(
                (p: Pesanan) => p.id === idCari
            );

            if (!Number.isInteger(idCari) || ditemukan === undefined) {
                console.log(`[!] Pesanan dengan ID "${input.trim()}" tidak ditemukan.`);
            } else {
                tampilkanDetailPesanan(ditemukan);
            }
        }
    }
}

// FITUR DELETE / HAPUS PESANAN
// Fungsi untuk menghapus data pesanan berdasarkan ID dengan konfirmasi pelanggan.
function hapusPesanan(): void {
    console.log("\n======================================");
    console.log("            HAPUS PESANAN");
    console.log("======================================");

    // Memeriksa apakah daftar pesanan masih kosong.
    if (daftarPesanan.length === 0) {
        console.log("[INFO] Belum ada data pesanan yang tersimpan.");
        return;
    }

    // Menampilkan daftar pesanan singkat agar kasir mudah melihat ID yang akan dihapus.
    console.log("Daftar Pesanan Tersedia:");
    for (const p of daftarPesanan) {
        console.log(`- ID ${p.id}: ${p.pelanggan} | ${p.menu} (${formatRupiah(p.total)})`);
    }

    // Meminta input ID pesanan yang akan dihapus.
    const idHapus: number = inputAngka(
        "\nMasukkan ID pesanan yang akan dihapus: ",
        1,
        idBerikutnya - 1
    );

    // Mencari indeks posisi pesanan di dalam array daftarPesanan menggunakan findIndex.
    const indeksPesanan: number = daftarPesanan.findIndex(
        (p: Pesanan) => p.id === idHapus
    );

    // Jika indeks bernilai -1, artinya ID tersebut tidak ditemukan di dalam array.
    if (indeksPesanan === -1) {
        console.log(`[!] Pesanan dengan ID ${idHapus} tidak ditemukan.`);
        return;
    }

    // Mengambil objek pesanan yang ditemukan untuk ditampilkan detailnya sebelum dihapus.
    const pesananDihapus: Pesanan | undefined = daftarPesanan[indeksPesanan];
    if (pesananDihapus === undefined) {
        return;
    }

    // Menampilkan rincian lengkap pesanan agar tidak salah hapus.
    tampilkanDetailPesanan(pesananDihapus);

    // Meminta konfirmasi pelanggan/kasir sebelum menghapus data secara permanen.
    let konfirmasiValid: boolean = false;
    while (!konfirmasiValid) {
        const konfirmasi: string = inputTeks(
            `\nApakah pelanggan "${pesananDihapus.pelanggan}" yakin ingin menghapus pesanan ID ${idHapus}? (y/n): `
        ).toLowerCase();

        if (konfirmasi === "y" || konfirmasi === "ya") {
            // Menghapus 1 elemen pesanan dari array daftarPesanan menggunakan splice.
            daftarPesanan.splice(indeksPesanan, 1);
            console.log(
                `\n[SUKSES] Pesanan ID ${idHapus} atas nama "${pesananDihapus.pelanggan}" berhasil dihapus.`
            );
            konfirmasiValid = true;
        } else if (konfirmasi === "n" || konfirmasi === "tidak") {
            // Membatalkan penghapusan jika pengguna menjawab 'n' atau 'tidak'.
            console.log("\n[INFO] Penghapusan pesanan dibatalkan.");
            konfirmasiValid = true;
        } else {
            // Menampilkan peringatan jika input konfirmasi selain y/n.
            console.log("[!] Masukkan 'y' untuk ya atau 'n' untuk batal.");
        }
    }
}
// PROSES PILIHAN MENU
// Fungsi untuk menjalankan fitur berdasarkan pilihan.
function prosesMenu(pilihan: number): void {
    switch (pilihan) {
        case 1:
            // Menjalankan fitur tambah pesanan.
            tambahPesanan();
            break;
        case 2:
            // Menjalankan fitur lihat pesanan.
            lihatPesanan();
            break;
        case 3:
            console.log("\nFitur Update belum dikembangkan.");
            break;
        case 4:
         // Menjalankan fitur hapus pesanan.
         hapusPesanan();
         break;
        case 5:
            console.log("\nFitur Search belum dikembangkan.");
            break;
        case 6:
            // Menghentikan perulangan program.
            console.log("\nTerima kasih telah menggunakan");
            console.log("Aplikasi Kasir Ayam Gosip!");
            berjalan = false;
            break;
        default:
            console.log("\n[!] Pilihan menu tidak tersedia.");
            break;
    }
}

// PROGRAM UTAMA
// Mengulang menu sampai pengguna memilih keluar.
while (berjalan) {
    // Menampilkan menu utama.
    tampilkanMenu();
    // Meminta pilihan menu dari pengguna.
    const input: string = readlineSync.question(
        "Masukkan pilihan menu (1-6): "
    );

    // Mengubah input menjadi angka.
    const pilihan: number = Number(input);

    // Memeriksa validitas input.
    if (
        input.trim() === "" ||
        !validasiPilihan(pilihan)
    ) {
        console.log("\n[!] Input tidak valid!");
        console.log("Silakan masukkan angka 1 sampai 6.");
    } else {
        // Menjalankan fitur sesuai pilihan.
        prosesMenu(pilihan);
    }
}
