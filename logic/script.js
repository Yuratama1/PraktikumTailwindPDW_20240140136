async function loadKatalog() {
    const container = document.getElementById("daftarKamera");
    const selectKamera = document.getElementById("pilihanKamera");
    
    // Path disesuaikan agar bekerja di index maupun di subfolder /pages/
    const pathPrefix = window.location.pathname.includes('pages/') ? '../' : '';

    try {
        const response = await fetch(`${pathPrefix}data/daftarKamera.json`);
        const data = await response.json();

        // Mengisi Katalog jika ada container-nya
        if (container) {
            container.innerHTML = ""; 
            data.forEach(item => {
                container.innerHTML += `
                <div class="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100 transition hover:shadow-md">
                    <div class="h-56 w-full overflow-hidden bg-gray-200">
                        <img src="${item.image}" 
                            alt="${item.nama}" 
                            class="w-full h-full object-cover transition duration-500 hover:scale-110"
                            onerror="this.src='https://unsplash.com/photos/a-tripod-with-a-camera-attached-to-it-3KVNgry5NBw'">
                    </div>
                    <div class="p-6">
                        <h3 class="font-bold text-lg mb-1">${item.nama}</h3>
                        <p class="text-gray-500 text-xs mb-4">${item.deskripsi}</p>
                        <div class="flex justify-between items-center border-t pt-4">
                            <span class="text-blue-600 font-bold">${item.harga}</span>
                            <a href="booking.html" class="bg-blue-600 text-white px-4 py-2 rounded-lg text-xs font-semibold hover:bg-blue-700 transition">Sewa</a>
                        </div>
                    </div>
                </div>`;
            });
        }

        // Mengisi dropdown di halaman booking secara dinamis
        if (selectKamera) {
            selectKamera.innerHTML = '<option value="">-- Pilih Kamera/Gear --</option>';
            data.forEach(item => {
                const opt = document.createElement("option");
                opt.value = item.nama;
                opt.textContent = `${item.nama} (${item.harga})`;
                selectKamera.appendChild(opt);
            });
        }
    } catch (error) {
        console.error("Gagal memuat data:", error);
    }
}

function kirimData() {
    const nama = document.getElementById("nama").value;
    const kamera = document.getElementById("pilihanKamera").value;
    const tanggal = document.getElementById("tanggal").value;

    if (!nama || !kamera || !tanggal) {
        alert("Harap lengkapi formulir sewa!");
        return;
    }

    alert(`Konfirmasi Sewa Kamera:\n-------------------\nPenyewa: ${nama}\nItem: ${kamera}\nTanggal: ${tanggal}\n\nSilahkan ambil unit di toko kami.`);
    window.location.reload();
}

document.addEventListener('DOMContentLoaded', loadKatalog);