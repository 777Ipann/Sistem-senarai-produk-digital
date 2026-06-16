async function dapatkanProduk() {
    const status = document.getElementById("status");
    const senaraiProduk = document.getElementById("senaraiProduk");

    status.innerHTML = "Sedang mendapatkan data...";
    status.className = "";

    senaraiProduk.innerHTML = "";

    try {

        const response = await fetch(
            "https://jsonplaceholder.typicode.com/posts"
        );

        if (!response.ok) {
            throw new Error("Masalah sambungan API");
        }

        const data = await response.json();

        status.innerHTML = "Data berjaya diperoleh.";
        status.className = "success";

        data.forEach(post => {

            senaraiProduk.innerHTML += `
                <div class="post-card">
                    <h3>${post.title}</h3>
                    <p>${post.body}</p>
                </div>
            `;

        });

    } catch (error) {

        status.innerHTML =
            "Ralat: Gagal mendapatkan data daripada API.";

        status.className = "error";

        console.log(error);

    }
}