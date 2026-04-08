let produk = [
    {
        nama: "Dilan 1990",
        harga: 95000,
        deskripsi: "Novel romantis karya Pidi Baiq yang mengisahkan cinta remaja di Bandung tahun 1990. Penuh humor dan kenangan manis masa SMA."
    },
    {
        nama: "Metodologi Penelitian",
        harga: 209000,
        deskripsi: "Panduan lengkap untuk mahasiswa dan peneliti dalam menyusun karya ilmiah, skripsi, dan tesis dengan metode yang benar dan sistematis."
    },
    {
        nama: "Bahasa Inggris",
        harga: 28800,
        deskripsi: "Buku pelajaran Bahasa Inggris praktis untuk meningkatkan kemampuan berbicara, membaca, dan menulis dalam kehidupan sehari-hari."
    },
    {
        nama: "Pendidikan Pancasila",
        harga: 72000,
        deskripsi: "Buku wajib yang membahas nilai-nilai dasar Pancasila sebagai landasan kehidupan berbangsa dan bernegara bagi warga Indonesia."
    }
];

function formatRupiah(angka) {
    return "Rp " + angka.toLocaleString("id-ID");
}

function tampilProduk() {
    let container = document.getElementById("productContainer");
    container.innerHTML = "";

    produk.forEach((item, index) => {
        container.innerHTML += `
            <div class="card">
                <h4>${item.nama}</h4>
                <p class="harga">${formatRupiah(item.harga)}</p>
                <button class="btn-tentang" onclick="toggleDeskripsi(${index})">Tentang</button>
                <p class="deskripsi-buku" id="deskripsi-${index}" style="display:none;">${item.deskripsi}</p>
            </div>
        `;
    });
}

function toggleDeskripsi(index) {
    let el = document.getElementById("deskripsi-" + index);
    let btn = el.previousElementSibling;
    if (el.style.display === "none") {
        el.style.display = "block";
        btn.innerText = "Tutup";
    } else {
        el.style.display = "none";
        btn.innerText = "Tentang";
    }
}

function buatCheckboxBuku() {
    let div = document.getElementById("checkboxBuku");
    div.innerHTML = "";
    produk.forEach((item, index) => {
        div.innerHTML += `
            <label class="checkbox-buku-label">
                <input type="checkbox" class="pilih-buku" value="${index}">
                <span>${item.nama} — <strong>${formatRupiah(item.harga)}</strong></span>
            </label>
        `;
    });
}

tampilProduk();
buatCheckboxBuku();

document.getElementById("formPembelian").addEventListener("submit", function(e) {
    e.preventDefault();

    let nama = document.getElementById("nama").value.trim();
    let email = document.getElementById("email").value.trim();
    let jumlah = parseInt(document.getElementById("jumlah").value);
    let setuju = document.getElementById("setuju").checked;
    let metodeBayar = document.querySelector('input[name="bayar"]:checked');

    let bukuDipilih = [];
    document.querySelectorAll(".pilih-buku:checked").forEach(cb => {
        bukuDipilih.push(parseInt(cb.value));
    });

    let valid = true;

    document.getElementById("errNama").innerText = "";
    document.getElementById("errEmail").innerText = "";
    document.getElementById("errJumlah").innerText = "";
    document.getElementById("errBuku").innerText = "";
    document.getElementById("errSetuju").innerText = "";

    if (nama === "") {
        document.getElementById("errNama").innerText = "Nama wajib diisi";
        valid = false;
    }

    if (!email.includes("@") || !email.includes(".")) {
        document.getElementById("errEmail").innerText = "Format email tidak valid";
        valid = false;
    }

    if (isNaN(jumlah) || jumlah <= 0) {
        document.getElementById("errJumlah").innerText = "Jumlah harus lebih dari 0";
        valid = false;
    }

    if (bukuDipilih.length === 0) {
        document.getElementById("errBuku").innerText = "Pilih minimal 1 buku";
        valid = false;
    }

    if (!setuju) {
        document.getElementById("errSetuju").innerText = "Anda harus menyetujui syarat dan ketentuan";
        valid = false;
    }

    if (valid) {
        let totalHarga = 0;
        let daftarBuku = "";

        bukuDipilih.forEach(i => {
            let buku = produk[i];
            let subtotal = buku.harga * jumlah;
            totalHarga += subtotal;
            daftarBuku += `
                <tr>
                    <td>${buku.nama}</td>
                    <td>${formatRupiah(buku.harga)}</td>
                    <td>${jumlah}</td>
                    <td>${formatRupiah(subtotal)}</td>
                </tr>
            `;
        });

        let ringkasanDiv = document.getElementById("ringkasanPembelian");
        ringkasanDiv.style.display = "block";
        ringkasanDiv.innerHTML = `
            <h3>✅ Pembelian Berhasil!</h3>
            <p><strong>Nama:</strong> ${nama}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Metode Pembayaran:</strong> ${metodeBayar ? metodeBayar.value : "-"}</p>
            <table class="tabel-ringkasan">
                <thead>
                    <tr>
                        <th>Judul Buku</th>
                        <th>Harga Satuan</th>
                        <th>Jumlah</th>
                        <th>Subtotal</th>
                    </tr>
                </thead>
                <tbody>
                    ${daftarBuku}
                </tbody>
                <tfoot>
                    <tr>
                        <td colspan="3"><strong>Total Pembayaran</strong></td>
                        <td><strong>${formatRupiah(totalHarga)}</strong></td>
                    </tr>
                </tfoot>
            </table>
        `;

        ringkasanDiv.scrollIntoView({ behavior: "smooth" });
        document.getElementById("formPembelian").reset();
    }
});
