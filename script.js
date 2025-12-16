document.addEventListener("DOMContentLoaded", function () {

    const input = document.querySelector(".input");
    const tombolTambah = document.querySelector(".tambah");
    const ol = document.querySelector("ol");

    tombolTambah.addEventListener("click", function () {
        const nilaiInput = input.value;

        if (nilaiInput === "") return;

        // buat elemen li
        const li = document.createElement("li");

        // buat text
        const p = document.createElement("p");
        p.textContent = nilaiInput;

        // buat tombol hapus
        const btnHapus = document.createElement("button");
        btnHapus.textContent = "Hapus";
        btnHapus.classList.add("hapus");

        // event hapus
        btnHapus.addEventListener("click", function () {
            li.remove();
        });

        // gabungkan ke li
        li.appendChild(p);
        li.appendChild(btnHapus);

        // masukkan ke ol
        ol.appendChild(li);

        // kosongkan input
        input.value = "";
    });
});
