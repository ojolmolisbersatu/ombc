// ===== MODE ADMIN / USER (hanya untuk akun yang juga admin). Muat setelah app.js =====
(function () {
  var st = document.createElement("style");
  st.textContent = ".admin-menu{display:none}.modesw{display:grid;grid-template-columns:1fr 1fr;gap:4px;padding:4px;margin:0 0 12px;background:var(--white);border:1px solid var(--line);border-radius:14px}" +
    ".modesw button{position:relative;border:0;border-radius:10px;padding:10px;background:none;color:var(--mute);font-weight:800}.modesw button.on{background:var(--ink);color:#fff}";
  document.head.appendChild(st);

  var KEY = "omb_mode", restored = false;
  function saved() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }

  function switcher() {
    var adm = S.tab === "admin", n = S.tops.length + S.unpaid.length;
    return '<div class="modesw"><button class="' + (adm ? "" : "on") + '" data-act="tab" data-v="charge">Mode User</button>' +
      '<button class="' + (adm ? "on" : "") + '" data-act="tab" data-v="admin">Mode Admin' + (!adm && n ? " (" + n + ")" : "") + '</button></div>';
  }

  var userNav = navBar;
  navBar = function () {
    if (!(S.admin && S.tab === "admin")) {
      var a = S.admin; S.admin = false; // sembunyikan tombol Admin di nav user
      try { return userNav(); } finally { S.admin = a; }
    }
    var items = [["sessions", "bolt", "Sesi", S.unpaid.length], ["topup", "coin", "Saldo", S.tops.length], ["add", "profil", "Anggota", 0], ["reset", "setting", "Password", 0]];
    return '<nav class="nav">' + items.map(function (x) {
      return '<button class="' + (S.adminMenu === x[0] ? "on" : "") + '" data-act="adminmenu" data-v="' + x[0] + '">' + ic(x[1]) + x[2] + (x[3] ? '<span class="badge">' + x[3] + '</span>' : "") + '</button>';
    }).join("") + '</nav>';
  };

  var r0 = render;
  render = function () {
    if (!S.user) { restored = false; if (S.tab === "admin") S.tab = "charge"; return r0(); }
    // Buka kembali mode terakhir, kecuali aplikasi dibuka dari QR charger
    if (S.admin && !restored) {
      restored = true;
      if (saved() === "admin" && S.page !== "bayar" && !S.deep && !/[?&]charger=/.test(location.search)) { S.tab = "admin"; S.sig = ""; setTimeout(load, 0); }
    }
    r0();
    if (!S.admin) return;
    $app.insertAdjacentHTML("afterbegin", switcher());
    if (S.tab === "admin") $app.insertAdjacentHTML("beforeend", '<button class="big ghost" data-act="logout">Keluar</button>' );
  };

  if (S.user) render(); // jika layar sudah sempat tampil sebelum skrip ini dimuat

  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-act='tab']");
    if (t) { try { localStorage.setItem(KEY, t.dataset.v === "admin" ? "admin" : "user"); } catch (x) {} window.scrollTo(0, 0); }
    if (e.target.closest("[data-act='adminmenu']")) window.scrollTo(0, 0);
  }, true);
})();
