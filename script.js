(function () {
  var LOGO = CONFIG.logo;

  var PHOTOS = CONFIG.photos;
  var HERO_PHOTO = CONFIG.heroPhoto;
  var PICKS = CONFIG.picks;
  var DATA = CONFIG.data;

  var KEYS = ["id","name","body","fuel","price","color","motor","power","torque","gearbox","conso","co2","accel","vmax","length","trunk","seats","tankLabel","tank","warranty"];
  DATA.forEach(function (b) {
    b.models = b.models.map(function (a) {
      var o = {}; KEYS.forEach(function (k, i) { o[k] = a[i]; });
      o.brandId = b.id; o.brandName = b.name;
      o.photo = PHOTOS[b.id + "-" + o.id] || "";
      return o;
    });
  });

  var BODY_LABEL = { city: "Citadine", compact: "Compacte", suv: "SUV" };
  var PATHS = {
    city: {
      body: "M20 90 L24 72 Q30 64 62 60 L100 40 Q120 30 160 30 L208 32 Q240 36 262 60 L292 66 Q304 70 304 90 Z",
      glass: "M96 58 L114 42 Q124 36 152 36 L154 58 Z M162 36 L204 38 Q224 42 240 58 L162 58 Z"
    },
    compact: {
      body: "M18 90 L22 72 Q28 62 58 58 L96 36 Q116 26 160 26 L214 28 Q246 32 266 58 L296 64 Q306 70 306 90 Z",
      glass: "M92 56 L112 38 Q124 31 152 31 L154 56 Z M162 31 L208 33 Q230 38 246 56 L162 56 Z"
    },
    suv: {
      body: "M16 92 L20 68 Q26 58 54 54 L84 30 Q100 22 140 22 L214 22 Q244 26 262 50 L296 58 Q308 64 308 92 Z",
      glass: "M88 52 L104 32 Q112 27 142 27 L146 52 Z M154 27 L208 27 Q230 30 246 52 L154 52 Z"
    }
  };

  function car(body, color) {
    var p = PATHS[body];
    return '<svg viewBox="0 0 320 120" role="img" aria-label="Silhouette ' + BODY_LABEL[body].toLowerCase() + '">' +
      '<ellipse cx="160" cy="108" rx="140" ry="6" fill="var(--line)"/>' +
      '<path d="' + p.body + '" fill="' + color + '"/>' +
      '<path d="' + p.glass + '" fill="#dfe6f2" opacity="0.9"/>' +
      '<circle cx="80" cy="92" r="19" fill="#1b1c2c"/><circle cx="80" cy="92" r="8" fill="#9aa0b4"/>' +
      '<circle cx="246" cy="92" r="19" fill="#1b1c2c"/><circle cx="246" cy="92" r="8" fill="#9aa0b4"/>' +
      '<rect x="296" y="72" width="10" height="6" rx="2" fill="#f2d36b"/>' +
      '</svg>';
  }

  // Photo réelle si elle existe, sinon silhouette.
  function visual(m) {
    if (m.photo) {
      return '<img class="photo" src="' + m.photo + '" alt="' + m.brandName + ' ' + m.name + '" loading="lazy" data-body="' + m.body + '" data-color="' + m.color + '">';
    }
    return car(m.body, m.color);
  }
  function armPhotos(root) {
    Array.prototype.forEach.call(root.querySelectorAll("img.photo"), function (img) {
      img.addEventListener("error", function () {
        var tmp = document.createElement("div");
        tmp.innerHTML = car(img.getAttribute("data-body"), img.getAttribute("data-color"));
        if (img.parentNode) img.parentNode.replaceChild(tmp.firstChild, img);
      });
    });
  }

  var LOGOS = CONFIG.logos;
  function logoImg(b) { return '<img src="' + LOGOS[b.id] + '" alt="">'; }
  function badge(m) { return '<span class="blogo ab"><img src="' + LOGOS[m.brandId] + '" alt="Logo ' + m.brandName + '"></span>'; }

  function money(n) { return Math.round(n).toLocaleString("fr-FR") + " MAD"; }

  var state = { brand: null, model: null };
  var view = "home";
  var fsel = "";
  var sim = { apport: 20, mois: 60, taux: 6.5 };
  var $ = function (id) { return document.getElementById(id); };
  var els = {
    brands: $("brands"), models: $("models"), detail: $("detail"), steps: $("steps"),
    bc: $("brand-count"), mc: $("model-count"), hm: $("h-model"),
    vHome: $("v-home"), vCatalog: $("v-catalog"), vFiches: $("v-fiches"),
    navHome: $("nav-home"), navCatalog: $("nav-catalog"), navFiches: $("nav-fiches"),
    fchips: $("fchips"), fgrid: $("fgrid"), ftitle: $("f-title"), fcount: $("f-count"),
    hbrands: $("home-brands"), hpicks: $("home-picks"), hstats: $("hero-stats"), hart: $("hero-art")
  };

  Array.prototype.forEach.call(document.querySelectorAll("img.logo-img"), function (i) { i.src = LOGO; });

  function findBrand(id) { return DATA.filter(function (b) { return b.id === id; })[0] || null; }
  function findModel(b, id) { return b ? (b.models.filter(function (m) { return m.id === id; })[0] || null) : null; }
  function minPrice(b) { return Math.min.apply(null, b.models.map(function (m) { return m.price; })); }
  function allModels() { var l = []; DATA.forEach(function (b) { l = l.concat(b.models); }); return l; }

  function row(k, v) { return '<div class="row"><dt>' + k + '</dt><dd class="num">' + v + '</dd></div>'; }
  function specGroups(m) {
    var groups = [
      ["Motorisation", [["Moteur", m.motor], ["Puissance", m.power], ["Couple", m.torque], ["Boîte", m.gearbox]]],
      ["Performances", [["0 à 100 km/h", m.accel], ["Vitesse maximale", m.vmax]]],
      ["Consommation et émissions", [["Consommation mixte", m.conso], ["Émissions de CO\u2082", m.co2], [m.tankLabel, m.tank]]],
      ["Dimensions et habitabilité", [["Longueur", m.length], ["Volume de coffre", m.trunk], ["Places", m.seats]]],
      ["Garantie", [["Garantie constructeur", m.warranty]]]
    ];
    return groups.map(function (g) {
      return '<div class="group"><h3>' + g[0] + '</h3><dl>' + g[1].map(function (r) { return row(r[0], r[1]); }).join("") + '</dl></div>';
    }).join("");
  }

  function brandTile(b, tag, pressed) {
    var attrs = tag === "a" ? ' href="#' + b.id + '"' : ' type="button" data-brand="' + b.id + '" aria-pressed="' + pressed + '"';
    return '<' + tag + ' class="brand"' + attrs + '>' +
      '<span class="blogo lg">' + logoImg(b) + '</span>' +
      '<span><strong>' + b.name + '</strong><small>' + b.origin + ' · dès <span class="num">' + money(minPrice(b)) + '</span></small></span></' + tag + '>';
  }

  /* ---------- Accueil ---------- */
  function renderHome() {
    var all = allModels();
    var cheapest = Math.min.apply(null, all.map(function (m) { return m.price; }));
    els.hstats.textContent = DATA.length + " marques · " + all.length + " modèles · à partir de " + money(cheapest);
    var silhouette = car("suv", "#e0242b");
    els.hart.innerHTML = HERO_PHOTO ? '<img class="hero-photo" src="' + HERO_PHOTO + '" alt="">' : silhouette;
    var hp = els.hart.querySelector("img");
    if (hp) hp.addEventListener("error", function () { els.hart.innerHTML = silhouette; });
    els.hbrands.innerHTML = DATA.map(function (b) { return brandTile(b, "a"); }).join("");
    els.hpicks.innerHTML = PICKS.map(function (p) {
      var m = findModel(findBrand(p[0]), p[1]);
      return '<a class="model" href="#' + m.brandId + '-' + m.id + '">' +
        '<div class="art">' + visual(m) + badge(m) + '</div>' +
        '<h3>' + m.brandName + ' ' + m.name + '</h3>' +
        '<div class="chips"><span class="chip">' + BODY_LABEL[m.body] + '</span><span class="chip">' + m.fuel + '</span><span class="chip">' + m.power + '</span></div>' +
        '<div class="price-line">À partir de <b class="num">' + money(m.price) + '</b></div></a>';
    }).join("");
    armPhotos(els.hpicks);
  }

  /* ---------- Catalogue ---------- */
  function renderBrands() {
    els.bc.textContent = DATA.length + " marques";
    els.brands.innerHTML = DATA.map(function (b) {
      return brandTile(b, "button", !!state.brand && state.brand.id === b.id);
    }).join("");
  }

  function renderModels() {
    var b = state.brand;
    if (!b) {
      els.hm.textContent = "Choisissez un modèle";
      els.mc.textContent = "";
      els.models.innerHTML = '<div class="empty">Sélectionnez d\u2019abord une marque pour voir ses modèles.</div>';
      return;
    }
    els.hm.textContent = "Modèles " + b.name;
    els.mc.textContent = b.models.length + " modèles";
    els.models.innerHTML = b.models.map(function (m) {
      return '<button class="model" type="button" data-model="' + m.id + '" aria-pressed="' + (!!state.model && state.model.id === m.id) + '">' +
        '<div class="art">' + visual(m) + badge(m) + '</div>' +
        '<h3>' + m.name + '</h3>' +
        '<div class="chips"><span class="chip">' + BODY_LABEL[m.body] + '</span><span class="chip">' + m.fuel + '</span><span class="chip">' + m.power + '</span></div>' +
        '<div class="price-line">À partir de <b class="num">' + money(m.price) + '</b></div></button>';
    }).join("");
    armPhotos(els.models);
  }

  function renderDetail() {
    var b = state.brand, m = state.model;
    if (!m) {
      els.detail.innerHTML = '<div class="empty">Choisissez un modèle pour afficher sa fiche technique et son prix.</div>';
      return;
    }
    els.detail.innerHTML =
      '<div class="detail">' +
        '<div class="panel">' +
          '<div class="stage">' + visual(m) + badge(m) + '</div>' +
          '<div class="title-row"><div class="chips"><span class="chip">' + b.name + '</span><span class="chip">' + BODY_LABEL[m.body] + '</span><span class="chip">' + m.fuel + '</span></div>' +
          '<h2>' + m.name + '</h2></div>' +
          '<div class="price-big"><span>Prix à partir de</span><strong class="num">' + money(m.price) + '</strong></div>' +
          '<div class="sim">' +
            '<h3>Simulation de crédit</h3>' +
            '<div class="fields">' +
              '<div class="field"><label for="f-apport">Apport : <span id="o-apport" class="num"></span></label><input id="f-apport" type="range" min="0" max="50" step="5" value="' + sim.apport + '"></div>' +
              '<div class="field"><label for="f-mois">Durée</label><select id="f-mois">' + [24, 36, 48, 60, 72, 84].map(function (n) { return '<option value="' + n + '"' + (n === sim.mois ? " selected" : "") + '>' + n + ' mois</option>'; }).join("") + '</select></div>' +
              '<div class="field"><label for="f-taux">Taux annuel (%)</label><input id="f-taux" type="number" min="0" max="20" step="0.1" value="' + sim.taux + '"></div>' +
            '</div>' +
            '<div class="result"><div class="main"><span>Mensualité estimée</span><b id="r-mens" class="num"></b></div><div><span>Montant financé</span><b id="r-fin" class="num"></b></div><div><span>Coût du crédit</span><b id="r-cout" class="num"></b></div></div>' +
            '<p class="legal">Estimation indicative à taux fixe, hors assurance et frais de dossier.</p>' +
          '</div>' +
        '</div>' +
        '<div class="panel"><div class="specs">' + specGroups(m) + '</div></div>' +
      '</div>';
    armPhotos(els.detail);
    bindSim();
    calc();
  }

  function calc() {
    var m = state.model; if (!m) return;
    var apportMad = m.price * sim.apport / 100;
    var P = m.price - apportMad;
    var n = sim.mois, r = sim.taux / 100 / 12;
    var mens = r === 0 ? P / n : P * r / (1 - Math.pow(1 + r, -n));
    $("o-apport").textContent = sim.apport + " % (" + money(apportMad) + ")";
    $("r-mens").textContent = money(mens) + " / mois";
    $("r-fin").textContent = money(P);
    $("r-cout").textContent = money(Math.max(0, mens * n - P));
  }

  function bindSim() {
    var a = $("f-apport"), d = $("f-mois"), t = $("f-taux");
    a.addEventListener("input", function () { sim.apport = Number(a.value); calc(); });
    d.addEventListener("change", function () { sim.mois = Number(d.value); calc(); });
    t.addEventListener("input", function () {
      var v = parseFloat(t.value);
      if (!isNaN(v) && v >= 0 && v <= 20) { sim.taux = v; calc(); }
    });
  }

  function renderSteps() {
    var cur = !state.brand ? 1 : (!state.model ? 2 : 3);
    Array.prototype.forEach.call(els.steps.children, function (li) {
      var s = Number(li.getAttribute("data-s"));
      li.className = s === cur ? "on" : (s < cur ? "done" : "");
    });
  }

  /* ---------- Fiches techniques ---------- */
  function renderFiches() {
    els.fchips.innerHTML =
      '<button class="fchip" type="button" data-f="" aria-pressed="' + (fsel === "") + '">Toutes</button>' +
      DATA.map(function (b) {
        return '<button class="fchip" type="button" data-f="' + b.id + '" aria-pressed="' + (fsel === b.id) + '">' + b.name + '</button>';
      }).join("");

    var list = fsel ? findBrand(fsel).models : allModels();
    els.ftitle.textContent = fsel ? "Modèles " + findBrand(fsel).name : "Tous les modèles";
    els.fcount.textContent = list.length + " fiches";

    els.fgrid.innerHTML = list.map(function (m) {
      return '<article class="fcard">' +
        '<div class="art">' + visual(m) + badge(m) + '</div>' +
        '<div class="chips"><span class="chip">' + m.brandName + '</span><span class="chip">' + BODY_LABEL[m.body] + '</span><span class="chip">' + m.fuel + '</span></div>' +
        '<div class="fhead"><h3 class="name">' + m.name + '</h3><span class="price num">' + money(m.price) + '</span></div>' +
        '<div class="specs">' + specGroups(m) + '</div>' +
        '<a class="flink" href="#' + m.brandId + '-' + m.id + '">Voir dans le catalogue</a>' +
        '</article>';
    }).join("");
    armPhotos(els.fgrid);
  }

  /* ---------- Navigation ---------- */
  function renderAll() {
    els.vHome.hidden = view !== "home";
    els.vCatalog.hidden = view !== "catalog";
    els.vFiches.hidden = view !== "fiches";
    [["home", els.navHome], ["catalog", els.navCatalog], ["fiches", els.navFiches]].forEach(function (p) {
      if (p[0] === view) p[1].setAttribute("aria-current", "page"); else p[1].removeAttribute("aria-current");
    });
    if (view === "home") renderHome();
    else if (view === "fiches") renderFiches();
    else { renderBrands(); renderModels(); renderDetail(); renderSteps(); }
  }

  function setHash() {
    var h = state.brand ? state.brand.id + (state.model ? "-" + state.model.id : "") : "catalogue";
    try { if (location.hash.slice(1) !== h) location.hash = h; } catch (e) {}
  }

  function scrollToId(id) {
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var el = $(id);
    if (el && el.scrollIntoView) el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }

  function route(initial) {
    var h = (location.hash || "").slice(1);
    var picked = false;
    if (h === "" || h === "accueil") {
      view = "home";
    } else if (h.indexOf("fiches") === 0) {
      view = "fiches";
      var f = h.slice(7);
      fsel = findBrand(f) ? f : "";
    } else {
      view = "catalog";
      var i = h.indexOf("-");
      var b = findBrand(i < 0 ? h : h.slice(0, i));
      if (b) {
        picked = true;
        state.brand = b;
        state.model = i < 0 ? null : findModel(b, h.slice(i + 1));
      } else if (!state.brand) {
        state.brand = DATA[0];
        state.model = DATA[0].models[1];
      }
    }
    renderAll();
    if (!initial) {
      if (view === "catalog" && picked) scrollToId(state.model ? "s-detail" : "s-model");
      else window.scrollTo(0, 0);
    }
  }

  els.brands.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-brand]"); if (!btn) return;
    var b = findBrand(btn.getAttribute("data-brand"));
    if (!state.brand || state.brand.id !== b.id) { state.brand = b; state.model = null; }
    renderAll(); setHash(); scrollToId("s-model");
  });
  els.models.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-model]"); if (!btn) return;
    state.model = findModel(state.brand, btn.getAttribute("data-model"));
    renderAll(); setHash(); scrollToId("s-detail");
  });
  els.fchips.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-f]"); if (!btn) return;
    fsel = btn.getAttribute("data-f");
    try { location.hash = "fiches" + (fsel ? "-" + fsel : ""); } catch (err) {}
    renderAll();
  });

  window.addEventListener("hashchange", function () { route(false); });
  route(true);
})();
