
const app = document.getElementById("app");

const path = location.pathname.split("/").pop() || "index.html";

const navItems = [
  ["index.html", "Home"],
  ["explore.html", "Explore UMKM"],
  ["culinary.html", "Kuliner"],
  ["products.html", "Produk Lokal"],
  ["locations.html", "Locations"],
  ["services.html", "Services"]
];

function header() {
  return `
    <header>
      <div class="wrap">
        <nav>
          <a class="logo" href="index.html">LOKALIN<span>.</span></a>
          <div class="navlinks">
            ${navItems.map(([url, name]) =>
              `<a class="${path === url ? "active" : ""}" href="${url}">${name}</a>`
            ).join("")}
          </div>
          <a class="btn" href="register.html">Join as Partner</a>
        </nav>
      </div>
    </header>
  `;
}

function footer() {
  return `
    <footer>
      <div class="wrap">
        <div class="footergrid">
          <div>
            <a class="logo" href="index.html">LOKALIN.</a>
            <p style="max-width:320px;margin-top:12px">
              Platform penemuan dan promosi bisnis lokal Yogyakarta.
              Discover, support, and grow local.
            </p>
          </div>
          <div>
            <h4>Explore</h4>
            <p><a href="explore.html">Direktori UMKM</a></p>
            <p><a href="locations.html">Lokasi</a></p>
            <p><a href="culinary.html">Kuliner</a></p>
          </div>
          <div>
            <h4>For Business</h4>
            <p><a href="advertise.html">Pasang iklan</a></p>
            <p><a href="services.html">Layanan bisnis</a></p>
            <p><a href="register.html">Daftar mitra</a></p>
          </div>
        </div>
        <div class="copyright">
          © 2026 LOKALIN. Demo platform — data usaha perlu diverifikasi.
        </div>
      </div>
    </footer>
  `;
}

function card(b) {
  return `
    <article class="card">
      <img src="${b.image}" alt="${b.name}">
      <div class="cardbody">
        <span class="tag">${b.category}</span>
        <h3>${b.name}</h3>
        <p>${b.description}</p>
        <div class="meta">
          <span>📍 ${b.location}</span>
          <a href="business.html?id=${b.id}">Detail →</a>
        </div>
      </div>
    </article>
  `;
}

function home() {
  return `
    <section class="hero">
      <div class="wrap">
        <div class="hero-content">
          <div class="eyebrow">Discover the spirit of Yogyakarta</div>
          <h1>Every Local Business Has a Story.</h1>
          <p>
            Jelajahi kekayaan kuliner, oleh-oleh, kerajinan,
            dan bisnis lokal Yogyakarta. Temukan produk terbaik
            sekaligus dukung pertumbuhan UMKM lokal.
          </p>
          <a class="btn light" href="explore.html">
            Explore Local Business →
          </a>
        </div>
      </div>
    </section>

    <div class="wrap">
      <div class="searchbar">
        <input id="homeSearch" placeholder="Cari UMKM, kuliner, oleh-oleh, atau lokasi...">
        <button class="btn" onclick="homeSearch()">Search</button>
      </div>
    </div>

    <section>
      <div class="wrap">
        <div class="sectionhead">
          <div>
            <div class="label">Explore categories</div>
            <h2>Find What You Love.</h2>
            <p>Temukan berbagai jenis usaha lokal di Yogyakarta.</p>
          </div>
        </div>

        <div class="category-grid">
          ${[
            ["🍜", "Kuliner", "Makanan & minuman", "culinary.html"],
            ["🎁", "Oleh-oleh", "Buah tangan khas Jogja", "products.html"],
            ["🎨", "Kerajinan", "Karya kreatif lokal", "explore.html"],
            ["👘", "Fashion", "Batik & fashion", "explore.html"]
          ].map(c => `
            <a class="category" href="${c[3]}">
              <div class="emoji">${c[0]}</div>
              <h3>${c[1]}</h3>
              <p>${c[2]}</p>
            </a>
          `).join("")}
        </div>
      </div>
    </section>

    <section id="featured">
      <div class="wrap">
        <div class="sectionhead">
          <div>
            <div class="label">Local business directory</div>
            <h2>Discover Local Gems.</h2>
            <p>Contoh kawasan dan jenis usaha lokal Yogyakarta.</p>
          </div>
          <a class="btn outline" href="explore.html">View all →</a>
        </div>
        <div class="grid">
          ${businesses.slice(0, 3).map(card).join("")}
        </div>
      </div>
    </section>

    <section class="soft">
      <div class="wrap">
        <div class="sectionhead">
          <div>
            <div class="label">Explore by location</div>
            <h2>Discover Every Corner of Jogja.</h2>
            <p>Jelajahi pusat UMKM berdasarkan kawasan.</p>
          </div>
          <a class="btn outline" href="locations.html">All locations →</a>
        </div>

        <div class="locgrid">
          ${locations.slice(0, 3).map(loc => `
            <a class="loc" href="locations.html">
              <span>${loc.area}</span>
              <h3>${loc.name}</h3>
              <p>${loc.category} →</p>
            </a>
          `).join("")}
        </div>
      </div>
    </section>

    <section>
      <div class="wrap">
        <div class="promo">
          <div>
            <div class="label">Grow your local business</div>
            <h2>Your Business Deserves to Be Seen.</h2>
            <p>
              Punya usaha di Yogyakarta? Daftarkan bisnis dan kenalkan
              produkmu kepada lebih banyak orang melalui media promosi digital.
            </p>
          </div>
          <a class="btn light" href="register.html">Become a Partner →</a>
        </div>
      </div>
    </section>
  `;
}

function listing(title, desc, items = businesses) {
  return `
    <div class="wrap">
      <div class="pagehead">
        <div class="label">LOKALIN DIRECTORY</div>
        <h1>${title}</h1>
        <p>${desc}</p>
      </div>

      <div class="toolbar">
        <input id="filterInput" placeholder="Cari nama usaha, kategori, atau lokasi..." oninput="filterCards()">
        <select id="categoryFilter" onchange="filterCards()">
          <option value="">Semua kategori</option>
          <option>Kuliner</option>
          <option>Oleh-oleh</option>
          <option>Kerajinan</option>
          <option>Fashion</option>
        </select>
      </div>

      <div class="grid" id="listingGrid">
        ${items.map(card).join("")}
      </div>
    </div>
  `;
}

function locationPage() {
  return `
    <div class="wrap">
      <div class="pagehead">
        <div class="label">Explore Yogyakarta</div>
        <h1>Explore by Location.</h1>
        <p>
          Kenali kawasan perdagangan, sentra kuliner,
          oleh-oleh, dan kerajinan di Kota Yogyakarta.
        </p>
      </div>

      <div class="locgrid">
        ${locations.map(l => `
          <div class="loc">
            <span>${l.area}</span>
            <h3>${l.name}</h3>
            <p>${l.category}</p>
            <p style="margin-top:12px">${l.count}</p>
          </div>
        `).join("")}
      </div>

      <div class="notice">
        Lokasi di atas adalah kawasan potensial untuk pendataan.
        Pastikan nama dan alamat masing-masing mitra diverifikasi.
      </div>
    </div>
  `;
}

function formPage() {
  return `
    <div class="wrap">
      <div class="pagehead">
        <div class="label">Join our network</div>
        <h1>Daftarkan Bisnismu.</h1>
        <p>Kenalkan usaha lokalmu kepada pengunjung LOKALIN.</p>
      </div>

      <form class="formbox" id="partnerForm">
        <div class="formgrid">
          <div class="field">
            <label>Nama usaha *</label>
            <input name="business" required>
          </div>
          <div class="field">
            <label>Nama pemilik / PIC *</label>
            <input name="owner" required>
          </div>
          <div class="field">
            <label>Kategori *</label>
            <select name="category" required>
              <option value="">Pilih kategori</option>
              <option>Kuliner</option>
              <option>Oleh-oleh</option>
              <option>Kerajinan</option>
              <option>Fashion</option>
              <option>Lainnya</option>
            </select>
          </div>
          <div class="field">
            <label>Nomor WhatsApp *</label>
            <input name="phone" required>
          </div>
        </div>

        <div class="field">
          <label>Alamat usaha *</label>
          <input name="address" required>
        </div>

        <div class="field">
          <label>Deskripsi usaha</label>
          <textarea name="description"></textarea>
        </div>

        <div class="notice">
          Demo formulir: data disimpan di browser ini saja (localStorage),
          belum dikirim ke server.
        </div>

        <button class="btn" type="submit">Simpan pendaftaran demo</button>
        <p id="formMessage" style="margin-top:14px;font-size:13px"></p>
      </form>
    </div>
  `;
}

function escapeHTML(s) {
  return String(s || "").replace(/[&<>"']/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[c]));
}

function dashboard() {
  let rows = JSON.parse(localStorage.getItem("lokalinPartners") || "[]");

  return `
    <div class="wrap">
      <div class="pagehead">
        <div class="label">Partner workspace</div>
        <h1>Dashboard Mitra.</h1>
        <p>Pratinjau pengelolaan pendaftaran bisnis lokal.</p>
      </div>

      <div class="stats">
        <div class="stat"><strong>${businesses.length}</strong><span>Contoh listing</span></div>
        <div class="stat"><strong>${rows.length}</strong><span>Pendaftaran tersimpan di browser</span></div>
        <div class="stat"><strong>0</strong><span>Iklan aktif (demo)</span></div>
      </div>

      <h2 style="font:600 25px 'Playfair Display';margin:25px 0 15px">
        Pendaftaran terbaru
      </h2>

      <div class="tablewrap">
        <table>
          <thead>
            <tr>
              <th>Nama usaha</th>
              <th>Pemilik</th>
              <th>Kategori</th>
              <th>WhatsApp</th>
            </tr>
          </thead>
          <tbody>
            ${rows.length ? rows.map(r => `
              <tr>
                <td>${escapeHTML(r.business)}</td>
                <td>${escapeHTML(r.owner)}</td>
                <td>${escapeHTML(r.category)}</td>
                <td>${escapeHTML(r.phone)}</td>
              </tr>
            `).join("") : `
              <tr><td colspan="4">Belum ada pendaftaran.</td></tr>
            `}
          </tbody>
        </table>
      </div>

      <div class="notice">
        Dashboard ini masih demo frontend, belum memakai akun,
        database online, atau kontrol akses.
      </div>
    </div>
  `;
}

function businessDetail() {
  const id = Number(new URLSearchParams(location.search).get("id"));
  const b = businesses.find(x => x.id === id) || businesses[0];

  return `
    <div class="wrap">
      <div class="pagehead">
        <div class="label">Local business profile</div>
        <h1>${b.name}</h1>
        <p>${b.category} · ${b.location}</p>
      </div>

      <div class="grid" style="grid-template-columns:1.2fr 1fr">
        <div class="card">
          <img style="height:360px" src="${b.image}" alt="${b.name}">
        </div>
        <div>
          <span class="tag">${b.category}</span>
          <h2 style="font:600 30px 'Playfair Display';margin:10px 0">${b.name}</h2>
          <p style="color:var(--muted);line-height:1.8;font-size:13px">${b.description}</p>
          <div class="notice">
            <b>Alamat kawasan</b><br>
            ${b.address}<br><br>
            Kontak pemilik belum tersedia pada data demo.
          </div>
          <a class="btn outline" href="explore.html">Kembali ke direktori</a>
        </div>
      </div>
    </div>
  `;
}

function generic(title, subtitle, body) {
  return `
    <div class="wrap">
      <div class="pagehead">
        <div class="label">LOKALIN BUSINESS</div>
        <h1>${title}</h1>
        <p>${subtitle}</p>
      </div>
      ${body}
    </div>
  `;
}

let content = "";

if (path === "index.html") {
  content = home();
} else if (path === "explore.html") {
  content = listing("Explore Local Businesses", "Jelajahi direktori bisnis dan UMKM lokal Yogyakarta.");
} else if (path === "culinary.html") {
  content = listing("Kuliner Jogja", "Temukan makanan tradisional, jajanan, dan tempat makan lokal.", businesses.filter(b => b.type === "kuliner"));
} else if (path === "products.html") {
  content = listing("Produk & Oleh-oleh Lokal", "Temukan buah tangan, kerajinan, batik, dan produk lokal.", businesses.filter(b => b.type !== "kuliner"));
} else if (path === "locations.html") {
  content = locationPage();
} else if (path === "business.html") {
  content = businessDetail();
} else if (path === "register.html") {
  content = formPage();
} else if (path === "dashboard.html") {
  content = dashboard();
} else if (path === "advertise.html") {
  content = generic("Promosikan Bisnismu", "Tingkatkan jangkauan dan kenalkan produk lokal kepada audiens yang lebih luas.", `
    <div class="grid">
      <div class="card"><div class="cardbody"><span class="tag">PROMOTION</span><h3>Featured Listing</h3><p>Penempatan usaha pada area pilihan direktori.</p></div></div>
      <div class="card"><div class="cardbody"><span class="tag">CAMPAIGN</span><h3>Content Promotion</h3><p>Publikasi cerita dan produk UMKM.</p></div></div>
      <div class="card"><div class="cardbody"><span class="tag">ADVERTISING</span><h3>Banner Placement</h3><p>Ruang promosi banner untuk bisnis lokal.</p></div></div>
    </div>
    <div class="notice">Layanan ini masih berupa konsep.</div>
    <a class="btn" href="register.html">Daftar minat promosi →</a>
  `);
} else if (path === "services.html") {
  content = generic("Business Development", "Dukungan digital untuk membantu UMKM lokal berkembang.", `
    <div class="grid">
      <div class="card"><div class="cardbody"><h3>Branding & Visual</h3><p>Konsep identitas merek dan materi promosi.</p></div></div>
      <div class="card"><div class="cardbody"><h3>Digital Marketing</h3><p>Strategi konten dan kampanye digital.</p></div></div>
      <div class="card"><div class="cardbody"><h3>Website Development</h3><p>Website profil dan katalog produk UMKM.</p></div></div>
    </div>
    <div class="notice">Layanan ini masih berupa rancangan penawaran awal.</div>
    <a class="btn" href="register.html">Hubungi / daftar minat →</a>
  `);
} else {
  content = home();
}

app.innerHTML = header() + content + footer();

function filterCards() {
  const q = (document.getElementById("filterInput")?.value || "").toLowerCase();
  const cat = document.getElementById("categoryFilter")?.value || "";
  const grid = document.getElementById("listingGrid");

  if (!grid) return;

  grid.querySelectorAll(".card").forEach(el => {
    const text = el.innerText.toLowerCase();
    const category = el.querySelector(".tag")?.innerText || "";
    el.style.display = text.includes(q) && (!cat || category === cat) ? "" : "none";
  });
}

function homeSearch() {
  const input = document.getElementById("homeSearch");
  const q = input ? input.value : "";
  location.href = "explore.html?q=" + encodeURIComponent(q);
}

if (path === "explore.html" || path === "culinary.html" || path === "products.html") {
  const q = new URLSearchParams(location.search).get("q");
  if (q) {
    const input = document.getElementById("filterInput");
    if (input) {
      input.value = q;
      filterCards();
    }
  }
}

const partnerForm = document.getElementById("partnerForm");

if (partnerForm) {
  partnerForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const formData = new FormData(partnerForm);
    const record = Object.fromEntries(formData.entries());

    const rows = JSON.parse(localStorage.getItem("lokalinPartners") || "[]");
    rows.push(record);

    localStorage.setItem("lokalinPartners", JSON.stringify(rows));

    document.getElementById("formMessage").textContent =
      "Pendaftaran demo berhasil disimpan di browser ini.";

    partnerForm.reset();
  });
}
