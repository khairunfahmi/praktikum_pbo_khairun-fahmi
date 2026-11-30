let logOutput = [];

function cetak(judul, nilai) {
    console.log(judul + ":", nilai);
    logOutput.push("<strong>" + judul + ":</strong> " + JSON.stringify(nilai));
}

// Variabel
var nama = "Budi";
cetak("Variabel awal", nama);
nama = "Anton";
cetak("Variabel diubah string", nama);
nama = 1;
cetak("Variabel diubah number", nama);

// Array
var data = ["satu", 2, true];
var arr2 = [["satu", "dua"], ["tiga", "empat"]];
cetak("Akses array data[2]", data[2]);
cetak("Akses array 2D arr2[0][1]", arr2[0][1]);

var huruf = ["a", "b", "c"];
huruf.push("d");
cetak("Array setelah push('d')", huruf);
var popped = huruf.pop();
cetak("Elemen di-pop()", popped);
cetak("Array akhir (length = " + huruf.length + ")", huruf);

// Pengendalian Struktur
var gelar;
var pendidikan = "S2";
if (pendidikan === "S1") {
    gelar = "Sarjana";
} else if (pendidikan === "S2") {
    gelar = "Master";
} else if (pendidikan === "S3") {
    gelar = "Doktor";
} else {
    gelar = "Tidak Diketahui";
}
cetak("Percabangan gelar (S2)", gelar);

var deret = [];
for (var i = 0; i < 5; i++) {
    deret.push(i);
}
cetak("Perulangan for (0..4)", deret);

// Object & Nested Object
var mobil = {
    "warna-badan": "merah",
    "nomor-polisi": "BK1234AB"
};
mobil["jumlah-roda"] = 4;
mobil.bahan_bakar = "Bensin";
cetak("Object mobil (warna-badan)", mobil["warna-badan"]);
cetak("Object mobil lengkap", mobil);

var jadwal = {
    platform: 34,
    telah_berangkat: false,
    asal: {
        kode_kota: "MDN",
        nama_kota: "Medan",
        waktu: "2013-12-29 14:00"
    },
    tujuan: {
        kode_kota: "JKT",
        nama_kota: "Jakarta",
        waktu: "2013-12-29 17:30"
    }
};
cetak("Nested object jadwal.asal.nama_kota", jadwal.asal.nama_kota);

// Prototype
var dasarMobil = { nama: "Mobil", jumlahBan: 4 };
var truk = Object.create(dasarMobil);
cetak("Prototype truk.nama", truk.nama);
cetak("Prototype truk.jumlahBan", truk.jumlahBan);

// Function
function tambahDeklarasi(a, b) {
    var hasil = a + b;
    return hasil;
}

var tambah = function (a, b) {
    return a + b;
};

var naikkan = function (n) {
    return n + 10;
};

cetak("tambahDeklarasi(3, 5)", tambahDeklarasi(3, 5));
cetak("naikkan(10)", naikkan(10));
cetak("tambah(naikkan(5), 7)", tambah(naikkan(5), 7));

document.getElementById("hasil-js").innerHTML = logOutput.join("<br>");