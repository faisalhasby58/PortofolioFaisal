/* Portofolio Faisal Hasby — vanilla JS. Data ada di data.js */
(function () {
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const svg = (p) => `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-full">${p}</svg>`;
  const icons = {
    menu: svg('<line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="18" y2="18"/>'),
    x: svg('<path d="M18 6 6 18"/><path d="m6 6 12 12"/>'),
    cap: svg('<path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>'),
    code: svg('<path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14.5 4-5 16"/>'),
    mountain: svg('<path d="m8 3 4 8 5-5 5 15H2L8 3z"/>'),
    bike: svg('<circle cx="18.5" cy="17.5" r="3.5"/><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="15" cy="5" r="1"/><path d="M12 17.5V14l-3-3 4-3 2 3h2"/>'),
    palette: svg('<circle cx="13.5" cy="6.5" r=".5"/><circle cx="17.5" cy="10.5" r=".5"/><circle cx="8.5" cy="7.5" r=".5"/><circle cx="6.5" cy="12.5" r=".5"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.9 0 1.6-.7 1.6-1.7 0-.4-.2-.8-.4-1.1-.3-.3-.4-.7-.4-1.1a1.6 1.6 0 0 1 1.6-1.7h2c3.1 0 5.6-2.5 5.6-5.6C22 6 17.5 2 12 2z"/>'),
  };
  const nav = [["tentang","Tentang Saya"],["pendidikan","Pendidikan"],["pengalaman","Pengalaman"],["skill","Skill"],["hobi","Hobi"],["galeri","Galeri"],["kontak","Kontak"]];
  const title = (eb, t) => `<div class="reveal mb-12"><p class="font-display text-sm font-semibold uppercase tracking-[0.2em] text-primary">${eb}</p><h2 class="mt-2 font-display text-3xl font-bold text-foreground md:text-4xl">${t}</h2></div>`;
  const pill = (o, active, attr) => `<button type="button" data-${attr}="${esc(o)}" class="rounded-full border px-4 py-1.5 text-sm transition ${o === active ? "border-primary bg-primary text-primary-foreground" : "bg-card text-muted-foreground hover:border-primary hover:text-primary"}">${esc(o)}</button>`;
  const p = profile;

  const html = `
<header class="fixed inset-x-0 top-0 z-50 border-b border-primary-foreground/10 bg-navy/85 backdrop-blur-md">
  <nav class="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
    <a href="#tentang" class="font-display text-lg font-bold text-primary-foreground">Faisal<span class="text-cyan">.</span></a>
    <ul class="hidden gap-6 lg:flex">${nav.map(([id,l]) => `<li><a href="#${id}" class="text-sm text-primary-foreground/75 transition-colors hover:text-cyan">${l}</a></li>`).join("")}</ul>
    <button type="button" id="menu-btn" aria-label="Buka menu" class="size-6 text-primary-foreground lg:hidden">${icons.menu}</button>
  </nav>
  <ul id="mobile-menu" class="border-t border-primary-foreground/10 bg-navy px-5 py-3 lg:hidden" hidden>${nav.map(([id,l]) => `<li><a href="#${id}" class="block py-2.5 text-primary-foreground/85 hover:text-cyan">${l}</a></li>`).join("")}</ul>
</header>
<main>
<section id="tentang" class="relative overflow-hidden bg-navy pt-28 pb-20 text-primary-foreground md:pt-36 md:pb-28">
  <div class="pointer-events-none absolute -right-32 -top-32 size-[28rem] rounded-full bg-primary/40 blur-3xl"></div>
  <div class="pointer-events-none absolute -bottom-40 -left-20 size-[22rem] rounded-full bg-cyan/20 blur-3xl"></div>
  <div class="relative mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-[1.2fr_1fr]">
    <div>
      <p class="font-display text-sm font-semibold uppercase tracking-[0.25em] text-cyan">Halo, saya</p>
      <h1 class="mt-3 font-display text-4xl font-bold leading-tight md:text-6xl">${esc(p.name)}</h1>
      <p class="mt-4 text-lg text-cyan/90">${esc(p.role)}</p>
      <p class="mt-5 max-w-xl text-primary-foreground/75">${esc(p.intro)}</p>
      <dl class="mt-8 grid gap-3 sm:grid-cols-3">${[["Domisili",p.domicile],["Fokus",p.focus],["Email",p.email]].map(([k,v]) => `<div class="min-w-0 rounded-lg border border-primary-foreground/10 bg-navy-2 p-3"><dt class="text-xs text-cyan">${k}</dt><dd class="mt-1 truncate text-sm">${esc(v)}</dd></div>`).join("")}</dl>
      <div class="mt-8 flex flex-wrap gap-3">
        <a href="#galeri" class="rounded-lg bg-primary px-6 py-3 font-semibold transition hover:-translate-y-0.5 hover:bg-primary/90">Lihat Galeri</a>
        <a href="#kontak" class="rounded-lg border border-cyan/60 px-6 py-3 font-semibold text-cyan transition hover:bg-cyan/10">Hubungi Saya</a>
      </div>
    </div>
    <div class="mx-auto w-full max-w-sm"><div class="relative">
      <div class="absolute inset-0 translate-x-4 translate-y-4 rounded-2xl border-2 border-cyan/60"></div>
      <img src="${p.photo}" alt="Foto ${esc(p.name)}" width="1050" height="1400" class="relative aspect-[3/4] w-full rounded-2xl object-cover shadow-2xl" />
    </div></div>
  </div>
</section>
<section id="pendidikan" class="mx-auto max-w-6xl px-5 py-24">${title("Riwayat","Pendidikan")}
  <ol class="relative ml-3 border-l-2 border-primary/25">${education.map((e) => `<li class="mb-10 ml-8">
    <span class="absolute -left-[17px] flex size-8 items-center justify-center rounded-full bg-primary p-2 text-primary-foreground">${icons.cap}</span>
    <div class="reveal rounded-xl border bg-card p-6 shadow-sm transition hover:shadow-md">
      <div class="flex flex-wrap items-center justify-between gap-2"><h3 class="font-display text-xl font-semibold">${esc(e.school)}</h3><span class="rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">${esc(e.period)}</span></div>
      <p class="mt-1 text-sm font-medium text-primary">${esc(e.level)} · ${esc(e.major)}</p>
      <p class="mt-3 text-muted-foreground">${esc(e.highlight)}</p>
    </div></li>`).join("")}</ol>
</section>
<section id="pengalaman" class="bg-secondary py-24"><div class="mx-auto max-w-6xl px-5">${title("Perjalanan","Pengalaman")}
  <div class="mb-8 inline-flex rounded-lg bg-card p-1 shadow-sm" id="exp-tabs"></div>
  <div class="grid gap-6 md:grid-cols-2" id="exp-list"></div>
</div></section>
<section id="skill" class="mx-auto max-w-6xl px-5 py-24">${title("Keahlian","Skill Programming")}
  <div class="mb-8 flex flex-wrap gap-2" id="skill-filters"></div>
  <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" id="skill-list"></div>
</section>
<section id="hobi" class="bg-navy py-24 text-primary-foreground"><div class="mx-auto max-w-6xl px-5">
  <div class="reveal mb-12"><p class="font-display text-sm font-semibold uppercase tracking-[0.2em] text-cyan">Di luar kelas</p><h2 class="mt-2 font-display text-3xl font-bold md:text-4xl">Hobi</h2></div>
  <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">${hobbies.map((h) => `<div class="reveal h-full"><div class="h-full rounded-xl border border-primary-foreground/10 bg-navy-2 p-6 transition hover:-translate-y-1 hover:border-cyan/50">
    <span class="flex size-12 items-center justify-center rounded-lg bg-primary/30 p-3 text-cyan">${icons[h.icon]}</span>
    <h3 class="mt-4 font-display text-lg font-semibold">${esc(h.title)}</h3><p class="mt-2 text-sm text-primary-foreground/70">${esc(h.desc)}</p></div></div>`).join("")}</div>
</div></section>
<section id="galeri" class="mx-auto max-w-6xl px-5 py-24">${title("Dokumentasi","Galeri Kegiatan")}
  <div class="mb-8 flex flex-wrap gap-2" id="gallery-filters"></div>
  <div class="columns-1 gap-4 sm:columns-2 lg:columns-3" id="gallery-list"></div>
</section>
<section id="kontak" class="bg-secondary py-24"><div class="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-2">
  <div>${title("Mari terhubung","Kontak")}
    <p class="-mt-6 text-muted-foreground">Punya pertanyaan atau ingin berkolaborasi? Kirim pesan melalui formulir atau hubungi saya langsung.</p>
    <ul class="mt-8 space-y-3">
      <li><a href="mailto:${esc(p.email)}" class="text-primary hover:underline">${esc(p.email)}</a></li>
      <li><a href="${esc(p.instagram)}" target="_blank" rel="noreferrer" class="hover:text-primary">Instagram</a></li>
      <li><a href="${esc(p.github)}" target="_blank" rel="noreferrer" class="hover:text-primary">GitHub</a></li>
      <li><a href="${esc(p.linkedin)}" target="_blank" rel="noreferrer" class="hover:text-primary">LinkedIn</a></li>
    </ul>
  </div>
  <form id="contact-form" novalidate class="rounded-xl border bg-card p-6 shadow-sm">
    ${[["name","Nama","text"],["email","Email","email"],["message","Pesan",""]].map(([n,l,t]) => `<label class="mb-4 block text-sm font-medium">${l}
      ${t ? `<input name="${n}" type="${t}" class="mt-1 w-full rounded-lg border bg-background px-4 py-2.5 outline-hidden focus:border-primary" />` : `<textarea name="${n}" rows="5" class="mt-1 w-full rounded-lg border bg-background px-4 py-2.5 outline-hidden focus:border-primary"></textarea>`}
      <span data-error="${n}" class="mt-1 block text-xs text-destructive"></span></label>`).join("")}
    <button type="submit" class="flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-3 font-semibold text-primary-foreground transition hover:bg-primary/90">Kirim Pesan</button>
    <p role="status" id="form-ok" class="mt-4 rounded-lg bg-accent p-3 text-sm text-accent-foreground" hidden>Terima kasih! Pesan Anda berhasil dikirim.</p>
  </form>
</div></section>
</main>
<footer class="bg-navy py-8 text-center text-sm text-primary-foreground/60">© ${new Date().getFullYear()} ${esc(p.name)}. Dibuat dengan semangat belajar.</footer>`;
  document.getElementById("app").innerHTML = html;

  // Menu mobile
  const menu = document.getElementById("mobile-menu"), menuBtn = document.getElementById("menu-btn");
  menuBtn.addEventListener("click", () => { menu.hidden = !menu.hidden; menuBtn.innerHTML = menu.hidden ? icons.menu : icons.x; });
  menu.addEventListener("click", (e) => { if (e.target.tagName === "A") { menu.hidden = true; menuBtn.innerHTML = icons.menu; } });

  // Pengalaman (tab)
  let tab = "organisasi";
  function renderExp() {
    document.getElementById("exp-tabs").innerHTML = [["organisasi","Organisasi"],["kerja","Kerja"]].map(([k,l]) => `<button type="button" data-tab="${k}" class="rounded-md px-5 py-2 text-sm font-medium transition ${tab === k ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}">Pengalaman ${l}</button>`).join("");
    document.getElementById("exp-list").innerHTML = (tab === "kerja" ? work : organization).map((it) => `<div class="rounded-xl border bg-card p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <p class="text-xs font-semibold text-primary">${esc(it.period)}</p><h3 class="mt-1 font-display text-lg font-semibold">${esc(it.role)}</h3><p class="text-sm text-muted-foreground">${esc(it.org)}</p>
      <ul class="mt-4 space-y-2 text-sm">${it.points.map((x) => `<li class="flex gap-2"><span class="mt-2 size-1.5 shrink-0 rounded-full bg-cyan"></span>${esc(x)}</li>`).join("")}</ul></div>`).join("");
  }
  document.getElementById("exp-tabs").addEventListener("click", (e) => { const b = e.target.closest("[data-tab]"); if (b) { tab = b.dataset.tab; renderExp(); } });

  // Skill (filter)
  const skillCats = ["Semua","Bahasa Pemrograman","Framework/Library","Tools & Database","Data/Web"];
  let skillCat = "Semua";
  function renderSkills() {
    document.getElementById("skill-filters").innerHTML = skillCats.map((c) => pill(c, skillCat, "skill")).join("");
    document.getElementById("skill-list").innerHTML = skills.filter((s) => skillCat === "Semua" || s.category === skillCat).map((s) => `<div class="rounded-xl border bg-card p-5 shadow-sm">
      <div class="flex items-center justify-between gap-2"><span class="flex items-center gap-2 font-semibold"><span class="size-4 text-primary">${icons.code}</span>${esc(s.name)}</span><span class="text-sm text-muted-foreground">${s.level}%</span></div>
      <span class="mt-1 inline-block rounded bg-accent px-2 py-0.5 text-xs text-accent-foreground">${esc(s.category)}</span>
      <div class="mt-3 h-2 overflow-hidden rounded-full bg-muted"><div class="h-full rounded-full bg-linear-to-r from-primary to-cyan" style="width:${s.level}%"></div></div></div>`).join("");
  }
  document.getElementById("skill-filters").addEventListener("click", (e) => { const b = e.target.closest("[data-skill]"); if (b) { skillCat = b.dataset.skill; renderSkills(); } });

  // Galeri (filter + lightbox)
  const galCats = ["Semua","Proyek & Karya","Organisasi & Prestasi","Dokumentasi/Hobi"];
  let galCat = "Semua";
  function renderGallery() {
    document.getElementById("gallery-filters").innerHTML = galCats.map((c) => pill(c, galCat, "gal")).join("");
    document.getElementById("gallery-list").innerHTML = gallery.map((g, i) => ({ g, i })).filter(({ g }) => galCat === "Semua" || g.category === galCat).map(({ g, i }) => `<button type="button" data-idx="${i}" class="group relative mb-4 block w-full overflow-hidden rounded-xl text-left shadow-sm">
      <img src="${g.src}" alt="${esc(g.title)}" loading="lazy" class="w-full transition duration-500 group-hover:scale-105" />
      <div class="absolute inset-x-0 bottom-0 bg-linear-to-t from-navy/90 to-transparent p-4 pt-12"><p class="font-semibold text-primary-foreground">${esc(g.title)}</p><p class="text-xs text-cyan">${esc(g.meta)}</p></div></button>`).join("");
  }
  document.getElementById("gallery-filters").addEventListener("click", (e) => { const b = e.target.closest("[data-gal]"); if (b) { galCat = b.dataset.gal; renderGallery(); } });
  const lb = document.getElementById("lightbox");
  document.getElementById("gallery-list").addEventListener("click", (e) => {
    const b = e.target.closest("[data-idx]"); if (!b) return;
    const g = gallery[Number(b.dataset.idx)];
    document.getElementById("lb-img").src = g.src; document.getElementById("lb-img").alt = g.title;
    document.getElementById("lb-title").textContent = g.title; document.getElementById("lb-meta").textContent = g.meta; document.getElementById("lb-desc").textContent = g.desc;
    lb.classList.add("open");
  });
  const closeLb = () => lb.classList.remove("open");
  document.getElementById("lb-close").addEventListener("click", closeLb);
  lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeLb(); });

  // Formulir kontak (validasi)
  const form = document.getElementById("contact-form");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form)); const err = {};
    const name = String(d.name).trim(), email = String(d.email).trim(), msg = String(d.message).trim();
    if (!name) err.name = "Nama wajib diisi"; else if (name.length > 100) err.name = "Nama maksimal 100 karakter";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 255) err.email = "Format email tidak valid";
    if (msg.length < 10) err.message = "Pesan minimal 10 karakter"; else if (msg.length > 1000) err.message = "Pesan maksimal 1000 karakter";
    form.querySelectorAll("[data-error]").forEach((s) => { s.textContent = err[s.dataset.error] || ""; });
    const ok = Object.keys(err).length === 0;
    document.getElementById("form-ok").hidden = !ok;
    if (ok) form.reset();
  });

  renderExp(); renderSkills(); renderGallery();

  // Animasi saat scroll
  const io = new IntersectionObserver((en) => en.forEach((x) => { if (x.isIntersecting) { x.target.classList.add("is-visible"); io.unobserve(x.target); } }), { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
})();
