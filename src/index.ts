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

// FITUR UPDATE / UBAH PESANAN
// Fungsi pembantu untuk mendapatkan harga dasar menu dan biaya topping dari data pesanan yang sudah ada.
function dapatkanHargaMenuDanTopping(pesanan: Pesanan): { hargaMenu: number; biayaTopping: number } {
    let hargaMenu: number = 0;
    let biayaTopping: number = 0;

    // Menentukan harga menu utama dan biaya topping sesuai nama menu dan topping yang tersimpan.
    if (pesanan.menu === "Ayam Gosip Hot") {
        hargaMenu = 18000;
        if (pesanan.level >= 3 && pesanan.level <= 4) {
            biayaTopping = 2000;
        }
    } else if (pesanan.menu === "Ayam Gosip Ori") {
        hargaMenu = 15000;
        if (pesanan.topping === "Saus Keju") {
            biayaTopping = 3000;
        } else if (pesanan.topping === "Saus Mentai") {
            biayaTopping = 2000;
        }
    } else if (pesanan.menu === "Ayam Goreng Gosip") {
        hargaMenu = 13000;
        biayaTopping = 0;
    }

    return { hargaMenu, biayaTopping };
}

// Fungsi untuk mengubah data pesanan berdasarkan ID, termasuk item tambahan, dan menghitung ulang harga.
function ubahPesanan(): void {
    console.log("\n======================================");
    console.log("             UBAH PESANAN");
    console.log("======================================");

    // Memeriksa apakah daftar pesanan kosong sebelum mencari ID.
    if (daftarPesanan.length === 0) {
        console.log("[INFO] Belum ada data pesanan yang tersimpan.");
        return;
    }

    // Menampilkan daftar ID dan nama pelanggan sebagai panduan kasir.
    console.log("Daftar Pesanan Tersedia:");
    for (const p of daftarPesanan) {
        console.log(`- ID ${p.id}: ${p.pelanggan} (${p.menu} x${p.porsi})`);
    }

    // Meminta input ID pesanan yang ingin diubah.
    const idUbah: number = inputAngka(
        "\nMasukkan ID pesanan yang akan diubah: ",
        1,
        idBerikutnya - 1
    );

    // Mencari objek pesanan di dalam array daftarPesanan berdasarkan ID.
    const pesanan: Pesanan | undefined = daftarPesanan.find(
        (p: Pesanan) => p.id === idUbah
    );

    // Validasi jika ID tidak ditemukan (misalnya karena sudah pernah dihapus).
    if (pesanan === undefined) {
        console.log(`[!] Pesanan dengan ID ${idUbah} tidak ditemukan.`);
        return;
    }

    // Menampilkan detail pesanan sebelum diubah.
    console.log("\nData pesanan saat ini:");
    tampilkanDetailPesanan(pesanan);

    // Mengambil harga dasar menu dan topping lama sebagai nilai awal sebelum diubah.
    let { hargaMenu, biayaTopping } = dapatkanHargaMenuDanTopping(pesanan);

    // Memilih bagian data pesanan yang ingin diubah.
    console.log("\n--- PILIH DATA YANG INGIN DIUBAH ---");
    console.log("1. Nama Pelanggan");
    console.log("2. Menu Utama & Topping");
    console.log("3. Jumlah Porsi");
    console.log("4. Menu Tambahan");
    console.log("5. Metode Pembayaran");
    console.log("6. Ubah Semua Data");
    console.log("0. Batal");

    const pilihanUbah: number = inputAngka("Pilih opsi ubah (0-6): ", 0, 6);

    // Jika kasir memilih 0, batalkan proses update.
    if (pilihanUbah === 0) {
        console.log("[INFO] Perubahan pesanan dibatalkan.");
        return;
    }

    // 1. Mengubah nama pelanggan (jika dipilih opsi 1 atau 6).
    if (pilihanUbah === 1 || pilihanUbah === 6) {
        pesanan.pelanggan = inputTeks(
            `Nama pelanggan baru (sebelumnya: ${pesanan.pelanggan}): `
        );
    }

    // 2. Mengubah menu utama, level, dan topping (jika dipilih opsi 2 atau 6).
    if (pilihanUbah === 2 || pilihanUbah === 6) {
        console.log("\n--- PILIH MENU UTAMA BARU ---");
        console.log("1. Ayam Gosip Hot - Rp18.000");
        console.log("2. Ayam Gosip Ori - Rp15.000");
        console.log("3. Ayam Goreng Gosip - Rp13.000");

        const pilihanMenuBaru: number = inputAngka("Pilih menu (1-3): ", 1, 3);
        // Reset level dan biaya topping sebelum menetapkan nilai baru.
        pesanan.level = 0;
        biayaTopping = 0;

        switch (pilihanMenuBaru) {
            case 1: {
                pesanan.menu = "Ayam Gosip Hot";
                hargaMenu = 18000;
                console.log("\n--- PILIH LEVEL PEDAS ---");
                console.log("1. Level 1");
                console.log("2. Level 2");
                console.log("3. Level 3 (+Rp2.000)");
                console.log("4. Level 4 (+Rp2.000)");
                pesanan.level = inputAngka("Pilih level (1-4): ", 1, 4);
                if (pesanan.level >= 3 && pesanan.level <= 4) {
                    biayaTopping = 2000;
                }
                pesanan.topping = `Level ${pesanan.level}`;
                break;
            }
            case 2: {
                pesanan.menu = "Ayam Gosip Ori";
                hargaMenu = 15000;
                console.log("\n--- PILIH SAUS ---");
                console.log("1. Saus Keju (+Rp3.000)");
                console.log("2. Saus Mentai (+Rp2.000)");
                const pilihanSaus: number = inputAngka("Pilih saus (1-2): ", 1, 2);
                if (pilihanSaus === 1) {
                    pesanan.topping = "Saus Keju";
                    biayaTopping = 3000;
                } else {
                    pesanan.topping = "Saus Mentai";
                    biayaTopping = 2000;
                }
                break;
            }
            case 3: {
                pesanan.menu = "Ayam Goreng Gosip";
                hargaMenu = 13000;
                console.log("\n--- PILIH SAMBAL ---");
                console.log("1. Sambal Pedas Manis");
                console.log("2. Sambal Mentah");
                console.log("3. Sambal Terasi");
                const pilihanSambal: number = inputAngka("Pilih sambal (1-3): ", 1, 3);
                switch (pilihanSambal) {
                    case 1:
                        pesanan.topping = "Sambal Pedas Manis";
                        break;
                    case 2:
                        pesanan.topping = "Sambal Mentah";
                        break;
                    case 3:
                        pesanan.topping = "Sambal Terasi";
                        break;
                    default:
                        pesanan.topping = "Tidak ada";
                        break;
                }
                break;
            }
        }
    }

    // 3. Mengubah jumlah porsi (jika dipilih opsi 3 atau 6).
    if (pilihanUbah === 3 || pilihanUbah === 6) {
        pesanan.porsi = inputAngka(
            `\nJumlah porsi baru (sebelumnya: ${pesanan.porsi}) (1-100): `,
            1,
            100
        );
    }

    // 4. Mengubah daftar item menu tambahan (jika dipilih opsi 4 atau 6).
    if (pilihanUbah === 4 || pilihanUbah === 6) {
        console.log("\n--- UBAH MENU TAMBAHAN ---");
        // Membuat array baru untuk menampung menu tambahan hasil pembaruan.
        const tambahanBaru: MenuTambahan[] = [];

        for (const item of daftarMenuTambahan) {
            // Mengecek apakah item tambahan ini sebelumnya sudah ada di pesanan.
            const itemLama: MenuTambahan | undefined = pesanan.tambahan.find(
                (t: MenuTambahan) => t.nama === item.nama
            );
            const jumlahLama: number = itemLama ? itemLama.jumlah : 0;

            // Meminta jumlah baru untuk setiap item menu tambahan (0 untuk menghapus/tidak membeli).
            const jumlahBaru: number = inputAngka(
                `Jumlah ${item.nama} - ${formatRupiah(item.harga)} (sebelumnya: ${jumlahLama}, isi 0 jika tidak ada): `,
                0,
                100
            );

            // Menyimpan ke daftar tambahan baru jika jumlah lebih dari 0.
            if (jumlahBaru > 0) {
                tambahanBaru.push({
                    nama: item.nama,
                    harga: item.harga,
                    jumlah: jumlahBaru
                });
            }
        }

        // Mengganti array tambahan lama dengan array tambahan yang sudah diperbarui.
        pesanan.tambahan = tambahanBaru;
    }

    // 5. Mengubah metode pembayaran dan nomor kasir (jika dipilih opsi 5 atau 6).
    if (pilihanUbah === 5 || pilihanUbah === 6) {
        console.log("\n--- METODE PEMBAYARAN BARU ---");
        console.log("1. Cash");
        console.log("2. E-Wallet");
        const pilihanPembayaran: number = inputAngka("Pilih pembayaran (1-2): ", 1, 2);

        if (pilihanPembayaran === 1) {
            pesanan.metode = "Cash";
            pesanan.kasir = 1;
        } else {
            pesanan.metode = "E-Wallet";
            pesanan.kasir = 2;
        }
    }

    // MENGHITUNG ULANG HARGA (SUBTOTAL, DISKON, TOTAL, DIBAYAR, KEMBALIAN)
    // Menghitung ulang subtotal berdasarkan harga menu, topping, porsi, dan tambahan terbaru.
    pesanan.subtotal = hitungSubtotal(
        hargaMenu,
        biayaTopping,
        pesanan.porsi,
        pesanan.tambahan
    );
    // Menghitung ulang diskon 10% jika subtotal baru melebihi Rp100.000.
    pesanan.diskon = hitungDiskon(pesanan.subtotal);
    // Menghitung ulang total akhir yang harus dibayar.
    pesanan.total = hitungTotal(pesanan.subtotal, pesanan.diskon);

    // Menyesuaikan ulang pembayaran dan kembalian setelah total harga berubah.
    if (pesanan.metode === "Cash") {
        console.log("\n--- PENYESUAIAN PEMBAYARAN CASH ---");
        console.log(`Total Pembayaran Baru : ${formatRupiah(pesanan.total)}`);
        console.log(`Uang Dibayarkan Lama  : ${formatRupiah(pesanan.dibayar)}`);

        // Meminta uang dibayarkan ulang agar dipastikan cukup untuk total harga yang baru.
        pesanan.dibayar = inputAngka(
            "Masukkan uang yang dibayarkan (minimal sesuai total baru): Rp",
            pesanan.total,
            1000000000
        );
        pesanan.kembalian = pesanan.dibayar - pesanan.total;
    } else {
        // Jika menggunakan E-Wallet, nominal dibayar otomatis mengikuti total baru tanpa kembalian.
        pesanan.dibayar = pesanan.total;
        pesanan.kembalian = 0;
    }

    // Menampilkan hasil pembaruan pesanan beserta rincian harga terbaru.
    console.log("\n[SUKSES] Data pesanan berhasil diperbarui dan harga telah dihitung ulang!");
    tampilkanDetailPesanan(pesanan);
}

// FITUR DELETE / HAPUS PESANAN
// Fungsi untuk menghapus pesanan berdasarkan ID.
function hapusPesanan(): void {
    console.log("\n======================================");
    console.log("             HAPUS PESANAN");
    console.log("======================================");

    if (daftarPesanan.length === 0) {
        console.log("[INFO] Belum ada data pesanan yang tersimpan.");
        return;
    }

    console.log("Daftar Pesanan Tersedia:");
    for (const pesanan of daftarPesanan) {
        console.log(`- ID ${pesanan.id}: ${pesanan.pelanggan} (${pesanan.menu} x${pesanan.porsi})`);
    }

    const idHapus: number = inputAngka(
        "\nMasukkan ID pesanan yang akan dihapus: ",
        1,
        idBerikutnya - 1
    );
    const indeks: number = daftarPesanan.findIndex(
        (pesanan: Pesanan) => pesanan.id === idHapus
    );

    if (indeks === -1) {
        console.log(`[!] Pesanan dengan ID ${idHapus} tidak ditemukan.`);
        return;
    }

    const pesananTerhapus: Pesanan | undefined = daftarPesanan.splice(indeks, 1)[0];
    if (pesananTerhapus !== undefined) {
        console.log(`[SUKSES] Pesanan ID ${pesananTerhapus.id} milik ${pesananTerhapus.pelanggan} berhasil dihapus.`);
    }
}

// FITUR SEARCH / CARI PESANAN
// Fungsi untuk mencari pesanan berdasarkan kata kunci dan filter tambahan.
function cariPesanan(): void {
    console.log("\n======================================");
    console.log("             CARI PESANAN");
    console.log("======================================");

    // Memeriksa apakah data pesanan masih kosong.
    if (daftarPesanan.length === 0) {
        console.log("[INFO] Belum ada data pesanan yang tersimpan.");
        return;
    }

    // Meminta kata kunci, lalu diubah ke huruf kecil agar tidak sensitif huruf besar/kecil.
    const kataKunci: string = readlineSync
        .question("Kata kunci (nama pelanggan/menu/topping/menu tambahan, Enter jika semua): ")
        .trim()
        .toLowerCase();

    // Filter tambahan 1: metode pembayaran.
    console.log("\n--- FILTER METODE PEMBAYARAN ---");
    console.log("1. Semua");
    console.log("2. Cash");
    console.log("3. E-Wallet");
    const filterMetode: number = inputAngka("Pilih filter metode (1-3): ", 1, 3);

    // Filter tambahan 2: rentang nilai berupa total pembayaran minimal.
    const totalMinimal: number = inputAngka(
        "Total pembayaran minimal Rp (isi 0 jika tanpa batas): Rp",
        0,
        1000000000
    );

    // Menyaring pesanan yang memenuhi kata kunci dan seluruh filter.
    const hasil: Pesanan[] = daftarPesanan.filter((p: Pesanan) => {
        // Mencocokkan kata kunci dengan pelanggan, menu, topping, atau menu tambahan.
        const cocokTambahan: boolean = p.tambahan.some(
            (t: MenuTambahan) => t.nama.toLowerCase().includes(kataKunci)
        );
        const cocokKata: boolean =
            kataKunci === "" ||
            p.pelanggan.toLowerCase().includes(kataKunci) ||
            p.menu.toLowerCase().includes(kataKunci) ||
            p.topping.toLowerCase().includes(kataKunci) ||
            cocokTambahan;

        // Mencocokkan metode pembayaran (1 = semua metode).
        let cocokMetode: boolean = true;
        if (filterMetode === 2) {
            cocokMetode = p.metode === "Cash";
        } else if (filterMetode === 3) {
            cocokMetode = p.metode === "E-Wallet";
        }

        // Mencocokkan total pembayaran minimal.
        const cocokTotal: boolean = p.total >= totalMinimal;

        return cocokKata && cocokMetode && cocokTotal;
    });

    // Menampilkan jumlah hasil pencarian.
    console.log("\n======================================");
    console.log("           HASIL PENCARIAN");
    console.log("======================================");
    console.log(`Jumlah data ditemukan : ${hasil.length} pesanan`);

    // Menampilkan pesan jika tidak ada pesanan yang cocok.
    if (hasil.length === 0) {
        console.log("[INFO] Tidak ada pesanan yang sesuai dengan kata kunci dan filter.");
        return;
    }

    // Menampilkan ringkasan setiap pesanan hasil pencarian.
    console.log("--------------------------------------");
    for (const p of hasil) {
        console.log(`ID Pesanan       : ${p.id}`);
        console.log(`Nama Pelanggan   : ${p.pelanggan}`);
        console.log(`Menu             : ${p.menu} (${p.topping})`);
        console.log(`Jumlah Porsi     : ${p.porsi}`);
        console.log(`Metode           : ${p.metode} (Kasir ${p.kasir})`);
        console.log(`Total Pembayaran : ${formatRupiah(p.total)}`);
        console.log("--------------------------------------");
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
            //Menjalankan fitur ubah pesanan
            ubahPesanan();
         break;
        case 4:
         // Menjalankan fitur hapus pesanan.
            hapusPesanan();
         break;
        case 5:
            // Menjalankan fitur cari pesanan.
            cariPesanan();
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
