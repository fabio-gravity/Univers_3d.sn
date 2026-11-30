(function () {
  "use strict";

  window.U3D_OK = true;
  const root = document.documentElement;
  root.classList.add("js");

  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const views = $$(".view");
  const SPA = views.length > 1;
  const PAGES = ["index", "catalogue", "realisations", "a-propos", "contact", "mentions-legales"];
  const store = {
    get(k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { window.localStorage.setItem(k, v); } catch (e) {} },
    sget(k) { try { return window.sessionStorage.getItem(k); } catch (e) { return null; } },
    sset(k, v) { try { window.sessionStorage.setItem(k, v); } catch (e) {} }
  };

  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const norm = (s) => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const ic = (name, cls) => {
    const set = typeof ICONS !== "undefined" ? ICONS : {};
    const body = set[name] || set.box || "";
    return '<svg class="' + (cls === undefined ? "ico" : cls) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + body + "</svg>";
  };

  const wa = (produit) => {
    const txt = produit ? "Bonjour, je souhaite un devis pour : " + produit : "Bonjour, je souhaite un devis gratuit.";
    return "https://wa.me/" + SITE.whatsapp + "?text=" + encodeURIComponent(txt);
  };
  const waText = (txt) => "https://wa.me/" + SITE.whatsapp + "?text=" + encodeURIComponent(txt);

  const parseHash = () => {
    const m = location.hash.match(/^#\/([^/?]*)(?:\/([^?]*))?(?:\?(.*))?$/);
    if (!m) return null;
    return { page: PAGES.indexOf(m[1]) > -1 ? m[1] : "index", anchor: m[2] || "", query: m[3] || "" };
  };
  const currentPage = () => {
    if (SPA) { const h = parseHash(); return h ? h.page : "index"; }
    return document.body.getAttribute("data-page") || "index";
  };
  const params = () => {
    if (SPA) { const h = parseHash(); return new URLSearchParams(h ? h.query : ""); }
    return new URLSearchParams(location.search);
  };
  const pageUrl = (page, p) => {
    const q = p ? "?" + new URLSearchParams(p).toString() : "";
    if (SPA) return "#/" + (page === "index" ? "" : page) + q;
    return (page === "index" ? "index.html" : page + ".html") + q;
  };
  const setParams = (p) => {
    const q = new URLSearchParams(p).toString();
    const page = currentPage();
    const url = SPA ? "#/" + page + (q ? "?" + q : "") : location.pathname + (q ? "?" + q : "");
    try { history.replaceState(null, "", url); } catch (e) {}
  };

  const track = (name, data) => {
    try {
      if (typeof window.gtag === "function") window.gtag("event", name, data || {});
      if (typeof window.fbq === "function") {
        if (name === "form_submit") window.fbq("track", "Lead");
        if (name === "whatsapp_click" || name === "call_click") window.fbq("track", "Contact");
      }
    } catch (e) {}
  };

  const hydrate = (scope) => {
    $$("[data-wa]", scope).forEach((a) => {
      a.href = wa(a.getAttribute("data-wa"));
      a.target = "_blank";
      a.rel = "noopener";
    });
    $$("[data-tel]", scope).forEach((a) => { a.href = "tel:" + SITE.telephone; });
    $$("[data-mail]", scope).forEach((a) => { a.href = "mailto:" + SITE.email + "?subject=" + encodeURIComponent("Demande de devis"); });
    $$("[data-insta]", scope).forEach((a) => {
      a.href = "https://www.instagram.com/" + SITE.instagram + "/";
      a.target = "_blank";
      a.rel = "noopener";
    });
    $$("[data-pdf]", scope).forEach((a) => {
      a.href = SITE.cataloguePdf;
      a.setAttribute("download", "Catalogue-Univers-3D-SN.pdf");
    });
    $$("[data-txt]", scope).forEach((n) => {
      const k = n.getAttribute("data-txt");
      if (k === "instagram") n.textContent = "@" + SITE.instagram;
      else if (SITE[k]) n.textContent = SITE[k];
    });
    $$("[data-year]", scope).forEach((n) => { n.textContent = new Date().getFullYear(); });
    $$("[data-nb-produits]", scope).forEach((n) => { n.textContent = PRODUITS.length; });
    $$("[data-reset-consent]", scope).forEach((b) => {
      b.addEventListener("click", () => {
        try { window.localStorage.removeItem("u3d-consent"); } catch (e) {}
        location.reload();
      });
    });
  };

  let io = null;
  const reveal = () => {
    const items = $$(".reveal:not(.in)");
    if (!("IntersectionObserver" in window)) { items.forEach((r) => r.classList.add("in")); return; }
    if (!io) {
      io = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    }
    items.forEach((r) => io.observe(r));
  };

  const header = $(".site-header");
  const menu = $("#menu");
  const burger = $(".burger");
  const closeMenu = () => {
    if (!menu) return;
    menu.classList.remove("open");
    document.body.classList.remove("menu-lock");
    if (burger) { burger.setAttribute("aria-expanded", "false"); burger.setAttribute("aria-label", "Ouvrir le menu"); }
  };
  if (burger && menu) {
    burger.addEventListener("click", () => {
      const open = !menu.classList.contains("open");
      if (open) {
        root.style.setProperty("--menu-top", Math.max(0, header.getBoundingClientRect().bottom) + "px");
        menu.classList.add("open");
        document.body.classList.add("menu-lock");
        burger.setAttribute("aria-expanded", "true");
        burger.setAttribute("aria-label", "Fermer le menu");
      } else {
        closeMenu();
      }
    });
    menu.addEventListener("click", (e) => { if (e.target.closest("a")) closeMenu(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeMenu(); });
    window.addEventListener("resize", () => { if (window.innerWidth >= 900) closeMenu(); });
  }
  const markNav = (page) => {
    $$("[data-nav]").forEach((a) => {
      if (a.getAttribute("data-nav") === page) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
  };

  const bandeau = $("[data-bandeau]");
  if (bandeau && SITE.bandeau && SITE.bandeau.texte) {
    $("[data-bandeau-texte]", bandeau).textContent = SITE.bandeau.texte;
    const link = $("a", bandeau);
    link.href = SITE.bandeau.devis ? wa(SITE.bandeau.devis) : wa();
    link.target = "_blank";
    link.rel = "noopener";
    bandeau.hidden = false;
  }

  const catById = (id) => CATEGORIES.find((c) => c.id === id) || {};
  const visual = (item, fallbackIcon) => {
    if (item.photo) {
      return '<div class="photo"><img src="' + esc(item.photo) + '" alt="' + esc(item.alt || item.nom + " imprimé en 3D par Univers 3D SN") + '" loading="lazy" decoding="async" width="400" height="400"></div>';
    }
    return '<div class="art" aria-hidden="true">' + ic(item.icone || fallbackIcon || "box", "") + "</div>";
  };

  const renderCategories = () => {
    $$('[data-render="categories"]').forEach((box) => {
      if (box.getAttribute("data-ready")) return;
      box.innerHTML = CATEGORIES.map((c) => {
        const n = PRODUITS.filter((p) => p.cat === c.id).length;
        return '<a class="card cat-tile reveal" href="' + pageUrl("catalogue", { cat: c.id }) + '">' + visual(c) +
          '<div class="cat-tile-body"><h3>' + esc(c.nom) + "</h3><p>" + esc(c.resume) + '</p><span class="count">' + n + " produits " + ic("arrow-right") + "</span></div></a>";
      }).join("");
      box.setAttribute("data-ready", "1");
    });
  };

  const productCard = (p) => {
    const c = catById(p.cat);
    const key = norm([p.nom, p.phrase, p.ideal, c.nom].join(" "));
    return '<article class="card product reveal" data-key="' + esc(key) + '">' + visual(p, c.icone) +
      '<div class="product-body"><span class="product-cat">' + esc(c.court || c.nom) + "</span><h3>" + esc(p.nom) + '</h3><p class="phrase">' + esc(p.phrase) +
      '</p><p class="ideal"><b>Idéal pour :</b> ' + esc(p.ideal) + "</p></div>" +
      '<div class="product-foot"><span class="price">Prix<b>Sur devis</b></span><a class="btn btn-primary" href="' + wa(p.nom) +
      '" target="_blank" rel="noopener" data-produit="' + esc(p.nom) + '" aria-label="Demander un devis pour ' + esc(p.nom) + ' sur WhatsApp">' + ic("whatsapp") + "Demander un devis</a></div></article>";
  };

  const cat = { cat: "", q: "" };
  const applyCatalogue = (fromUser) => {
    const box = $('[data-render="catalogue"]');
    if (!box) return;
    const q = norm(cat.q.trim());
    let total = 0;
    $$("[data-group]", box).forEach((g) => {
      const inCat = !cat.cat || g.getAttribute("data-group") === cat.cat;
      let shown = 0;
      $$(".product", g).forEach((p) => {
        const ok = inCat && (!q || p.getAttribute("data-key").indexOf(q) > -1);
        p.hidden = !ok;
        if (ok) { shown++; p.classList.add("in"); }
      });
      g.hidden = shown === 0;
      total += shown;
    });
    $$("[data-cat]").forEach((b) => b.setAttribute("aria-pressed", String(b.getAttribute("data-cat") === cat.cat)));
    const count = $("[data-count]");
    if (count) {
      const c = catById(cat.cat);
      count.textContent = total + (total > 1 ? " produits" : " produit") + (cat.cat ? " · " + c.nom : "") + (q ? " · « " + cat.q.trim() + " »" : "");
    }
    const empty = $("[data-empty]");
    if (empty) empty.hidden = total > 0;
    if (fromUser) setParams(cat.cat ? { cat: cat.cat } : {});
    const chips = $("[data-chips]");
    const active = $('[data-cat][aria-pressed="true"]');
    if (chips && active) {
      const left = active.offsetLeft - chips.offsetLeft - (chips.clientWidth - active.offsetWidth) / 2;
      if (chips.scrollTo) chips.scrollTo({ left: Math.max(0, left), behavior: fromUser ? "smooth" : "auto" });
    }
  };
  const renderCatalogue = () => {
    const box = $('[data-render="catalogue"]');
    if (!box) return;
    if (!box.getAttribute("data-ready")) {
      const chips = $("[data-chips]");
      chips.innerHTML = '<button class="chip-btn" type="button" data-cat="">Tous</button>' +
        CATEGORIES.map((c) => '<button class="chip-btn" type="button" data-cat="' + esc(c.id) + '">' + esc(c.court || c.nom) + "</button>").join("");
      box.innerHTML = CATEGORIES.map((c) => {
        const list = PRODUITS.filter((p) => p.cat === c.id);
        if (!list.length) return "";
        return '<section class="cat-group" id="cat-' + esc(c.id) + '" data-group="' + esc(c.id) + '"><div class="cat-group-head"><span class="badge-ico">' + ic(c.icone) +
          "</span><div><h2>" + esc(c.nom) + "</h2><p>" + esc(c.resume) + '</p></div></div><div class="products">' + list.map(productCard).join("") + "</div></section>";
      }).join("") + '<div class="empty" data-empty hidden><p>Aucun produit ne correspond à votre recherche.</p><p style="margin-top:14px"><a class="btn btn-primary" data-wa href="#">' + ic("whatsapp") + "Décrivez-nous votre idée</a></p></div>";
      hydrate(box);
      chips.addEventListener("click", (e) => {
        const b = e.target.closest("[data-cat]");
        if (!b) return;
        cat.cat = b.getAttribute("data-cat");
        applyCatalogue(true);
        const tb = $(".toolbar");
        if (tb) {
          const y = box.getBoundingClientRect().top + window.scrollY - tb.offsetHeight - (header ? header.offsetHeight : 0) - 8;
          if (window.scrollY > y) window.scrollTo({ top: y, behavior: "smooth" });
        }
      });
      const input = $("[data-search]");
      if (input) input.addEventListener("input", () => { cat.q = input.value; applyCatalogue(false); });
      box.setAttribute("data-ready", "1");
    }
    const want = params().get("cat") || "";
    cat.cat = CATEGORIES.some((c) => c.id === want) ? want : "";
    applyCatalogue(false);
  };

  const renderRealisations = () => {
    const box = $('[data-render="realisations"]');
    if (!box || box.getAttribute("data-ready")) return;
    box.setAttribute("data-ready", "1");
    const items = (typeof REALISATIONS !== "undefined" ? REALISATIONS : []).filter((r) => r.photo || r.video);
    if (!items.length) {
      box.innerHTML = '<div class="card soon reveal"><div><span class="kicker">Galerie en préparation</span><h2>Nos réalisations arrivent ici très bientôt</h2>' +
        "<p>Nous photographions nos derniers projets pour vous les présenter. En attendant, retrouvez nos impressions récentes sur Instagram ou demandez-nous des exemples adaptés à votre secteur.</p>" +
        '<div class="actions"><a class="btn btn-primary" data-wa="exemples de réalisations" href="#">' + ic("whatsapp") + 'Recevoir des exemples</a><a class="btn btn-ghost" data-insta href="#">' + ic("instagram") +
        '<span data-txt="instagram"></span></a></div></div><div class="soon-art art" aria-hidden="true">' + ic("printer", "") + "</div></div>";
      hydrate(box);
      reveal();
      return;
    }
    box.innerHTML = '<div class="gallery">' + items.map((r, i) => {
      const media = r.video
        ? '<video src="' + esc(r.video) + '" muted playsinline loop preload="metadata"' + (r.photo ? ' poster="' + esc(r.photo) + '"' : "") + "></video>"
        : '<img src="' + esc(r.photo) + '" alt="' + esc(r.titre + (r.client ? " – " + r.client : "")) + '" loading="lazy" decoding="async">';
      return '<figure class="shot reveal" tabindex="0" role="button" data-i="' + i + '">' + media + "<figcaption><b>" + esc(r.titre) + "</b>" + (r.client ? "<span>" + esc(r.client) + "</span>" : "") + "</figcaption></figure>";
    }).join("") + "</div>";
    const dlg = document.createElement("dialog");
    dlg.className = "lightbox";
    document.body.appendChild(dlg);
    const open = (i) => {
      const r = items[i];
      dlg.innerHTML = '<button class="lightbox-close" type="button" aria-label="Fermer">' + ic("x") + "</button>" +
        (r.video ? '<video src="' + esc(r.video) + '" controls autoplay playsinline style="max-height:80vh;margin:auto;border-radius:14px"></video>' : '<img src="' + esc(r.photo) + '" alt="' + esc(r.titre) + '">') +
        "<p>" + esc(r.titre) + (r.client ? " · " + esc(r.client) : "") + "</p>";
      $(".lightbox-close", dlg).addEventListener("click", () => dlg.close());
      if (dlg.showModal) dlg.showModal();
    };
    dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener("close", () => { dlg.innerHTML = ""; });
    box.addEventListener("click", (e) => { const f = e.target.closest("[data-i]"); if (f) open(+f.getAttribute("data-i")); });
    box.addEventListener("keydown", (e) => { const f = e.target.closest("[data-i]"); if (f && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); open(+f.getAttribute("data-i")); } });
    $$("video", box).forEach((v) => {
      if ("IntersectionObserver" in window) {
        new IntersectionObserver((en) => en.forEach((x) => (x.isIntersecting ? v.play().catch(() => {}) : v.pause())), { threshold: 0.4 }).observe(v);
      }
    });
    reveal();
  };

  const form = $("#form-devis");
  let started = Date.now();
  const formStatus = $("[data-form-status]");
  const resume = (fd) => {
    const lines = ["Bonjour, je souhaite un devis."];
    const add = (label, key) => { const v = (fd.get(key) || "").toString().trim(); if (v) lines.push(label + " : " + v); };
    add("Nom / entreprise", "Nom et entreprise");
    add("Produit", "Produit souhaité");
    add("Quantité", "Quantité");
    add("Message", "Message");
    return lines.join("\n");
  };
  const showStatus = (ok, text) => {
    if (!form || !formStatus) return;
    form.hidden = true;
    formStatus.classList.add("show");
    $("[data-status-ico]", formStatus).innerHTML = ic(ok ? "check" : "message-circle");
    $("[data-status-title]", formStatus).textContent = ok ? "Merci ! On vous répond très vite sur WhatsApp." : "L'envoi n'a pas abouti";
    $("[data-status-text]", formStatus).textContent = ok
      ? "Votre demande est bien partie. Pour aller encore plus vite, envoyez-la aussi directement sur WhatsApp."
      : "Pas d'inquiétude : envoyez votre demande sur WhatsApp, c'est le moyen le plus rapide de nous joindre.";
    const btn = $("[data-status-wa]", formStatus);
    btn.href = waText(text || "Bonjour, je souhaite un devis.");
    btn.target = "_blank";
    btn.rel = "noopener";
    formStatus.setAttribute("tabindex", "-1");
    formStatus.focus({ preventScroll: true });
    formStatus.scrollIntoView({ behavior: "smooth", block: "center" });
  };
  const initForm = () => {
    if (!form || form.getAttribute("data-ready")) return;
    form.setAttribute("data-ready", "1");
    const select = $("[name='Produit souhaité']", form);
    select.innerHTML = '<option value="">Choisir un produit (facultatif)</option>' +
      CATEGORIES.map((c) => '<optgroup label="' + esc(c.nom) + '">' + PRODUITS.filter((p) => p.cat === c.id).map((p) => "<option>" + esc(p.nom) + "</option>").join("") +
        "<option>" + esc(c.nom) + " – autre</option></optgroup>").join("") +
      '<optgroup label="Autre"><option>Plusieurs produits</option><option>Je ne sais pas encore, j\'ai besoin de conseils</option></optgroup>';
    const file = $("input[type='file']", form);
    const fileLabel = $("[data-file-label]", form);
    const fileField = file.closest(".field");
    file.addEventListener("change", () => {
      const f = file.files[0];
      fileField.classList.remove("invalid");
      if (!f) { fileLabel.textContent = "Ajouter votre logo ou un fichier (image ou PDF, 10 Mo max)"; return; }
      if (f.size > 10 * 1024 * 1024) {
        file.value = "";
        fileField.classList.add("invalid");
        fileLabel.textContent = "Fichier trop lourd (10 Mo max). Vous pourrez l'envoyer sur WhatsApp.";
        return;
      }
      fileLabel.textContent = f.name;
    });
    const validate = () => {
      let ok = true;
      $$("[required]", form).forEach((inp) => {
        const field = inp.closest(".field");
        let valid = inp.value.trim().length > 1;
        if (inp.type === "tel") valid = inp.value.replace(/\D/g, "").length >= 8;
        field.classList.toggle("invalid", !valid);
        if (!valid && ok) { inp.focus(); ok = false; }
      });
      const email = $("[name='email']", form);
      if (email.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
        email.closest(".field").classList.add("invalid");
        if (ok) email.focus();
        ok = false;
      } else {
        email.closest(".field").classList.remove("invalid");
      }
      return ok;
    };
    $$("input,textarea", form).forEach((inp) => inp.addEventListener("input", () => {
      const f = inp.closest(".field");
      if (f && f.classList.contains("invalid")) f.classList.remove("invalid");
    }));
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!validate()) return;
      const fd = new FormData(form);
      const text = resume(fd);
      if ((fd.get("_honey") || "").toString() || Date.now() - started < 2500) { showStatus(true, text); return; }
      track("form_submit", { produit: (fd.get("Produit souhaité") || "").toString() });
      fd.set("_subject", "Demande de devis – " + ((fd.get("Produit souhaité") || "").toString() || "site web"));
      const f = file.files[0];
      if (f) {
        store.sset("u3d-devis", text);
        const base = location.href.split("#")[0].split("?")[0];
        $("[name='_next']", form).value = SPA ? base + "#/contact?envoye=1" : base + "?envoye=1";
        $("[name='_subject']", form).value = fd.get("_subject");
        form.action = "https://formsubmit.co/" + SITE.formulaire;
        form.method = "POST";
        form.enctype = "multipart/form-data";
        HTMLFormElement.prototype.submit.call(form);
        return;
      }
      const data = {};
      fd.forEach((v, k) => { if (typeof v === "string" && k !== "attachment" && k !== "_next") data[k] = v; });
      form.classList.add("sending");
      fetch("https://formsubmit.co/ajax/" + SITE.formulaire, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data)
      }).then((r) => r.json().then((j) => ({ ok: r.ok, j: j })).catch(() => ({ ok: r.ok, j: {} })))
        .then((res) => {
          const success = res.ok && String(res.j.success) !== "false";
          showStatus(success, text);
          if (success) form.reset();
        })
        .catch(() => showStatus(false, text))
        .then(() => form.classList.remove("sending"));
    });
    const again = $("[data-status-again]");
    if (again) again.addEventListener("click", () => {
      formStatus.classList.remove("show");
      form.hidden = false;
      form.reset();
      fileLabel.textContent = "Ajouter votre logo ou un fichier (image ou PDF, 10 Mo max)";
      started = Date.now();
    });
  };
  const onContact = () => {
    initForm();
    if (!form) return;
    const p = params();
    const prod = p.get("produit");
    const select = $("[name='Produit souhaité']", form);
    if (prod && select) {
      const opt = Array.from(select.options).find((o) => o.text === prod);
      if (opt) opt.selected = true;
    }
    if (p.get("envoye") === "1") showStatus(true, store.sget("u3d-devis"));
  };

  const loadAnalytics = () => {
    if (window.__u3dStats) return;
    window.__u3dStats = true;
    if (SITE.googleAnalytics) {
      const s = document.createElement("script");
      s.async = true;
      s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(SITE.googleAnalytics);
      document.head.appendChild(s);
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag("js", new Date());
      window.gtag("config", SITE.googleAnalytics);
    }
    if (SITE.metaPixel) {
      (function (f, b, e, v) {
        if (f.fbq) return;
        const n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
        if (!f._fbq) f._fbq = n;
        n.push = n; n.loaded = true; n.version = "2.0"; n.queue = [];
        const t = b.createElement(e); t.async = true; t.src = v;
        const s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
      })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
      window.fbq("init", SITE.metaPixel);
      window.fbq("track", "PageView");
    }
  };
  const consent = () => {
    if (!SITE.googleAnalytics && !SITE.metaPixel) return;
    const choice = store.get("u3d-consent");
    if (choice === "oui") { loadAnalytics(); return; }
    if (choice === "non") return;
    const box = document.createElement("div");
    box.className = "consent";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-label", "Mesure d'audience");
    box.innerHTML = "<p>Nous utilisons des cookies de mesure d'audience pour améliorer le site. <a href=\"" + pageUrl("mentions-legales") + "\">En savoir plus</a></p>" +
      '<div class="consent-actions"><button class="btn btn-ghost" type="button" data-c="non">Refuser</button><button class="btn btn-primary" type="button" data-c="oui">Accepter</button></div>';
    document.body.appendChild(box);
    box.addEventListener("click", (e) => {
      const b = e.target.closest("[data-c]");
      if (!b) return;
      store.set("u3d-consent", b.getAttribute("data-c"));
      if (b.getAttribute("data-c") === "oui") loadAnalytics();
      box.remove();
    });
  };

  document.addEventListener("click", (e) => {
    const a = e.target.closest("a");
    if (!a) return;
    const href = a.getAttribute("href") || "";
    if (href.indexOf("https://wa.me/") === 0) track("whatsapp_click", { produit: a.getAttribute("data-produit") || a.getAttribute("data-wa") || "", page: currentPage() });
    else if (href.indexOf("tel:") === 0) track("call_click", { page: currentPage() });
    else if (href.indexOf("mailto:") === 0) track("email_click", { page: currentPage() });
    else if (a.hasAttribute("data-pdf")) track("pdf_download", { page: currentPage() });
    else if (a.hasAttribute("data-insta")) track("instagram_click", { page: currentPage() });
    if (href.length > 1 && href.charAt(0) === "#" && href.charAt(1) !== "/") {
      const t = document.getElementById(href.slice(1));
      if (t) { e.preventDefault(); t.scrollIntoView({ behavior: "smooth", block: "start" }); }
    }
  });

  const metaDesc = $('meta[name="description"]');
  const onPage = (page) => {
    markNav(page);
    renderCategories();
    if (page === "catalogue") renderCatalogue();
    if (page === "realisations") renderRealisations();
    if (page === "contact") onContact();
    reveal();
  };

  const route = () => {
    const h = parseHash();
    if (!h && location.hash.length > 1) {
      const t = document.getElementById(location.hash.slice(1));
      if (t) { t.scrollIntoView(); return; }
    }
    const page = h ? h.page : "index";
    let view = null;
    views.forEach((v) => {
      const on = v.getAttribute("data-view") === page;
      v.hidden = !on;
      if (on) view = v;
    });
    if (!view) return;
    document.title = view.getAttribute("data-title") || document.title;
    if (metaDesc && view.getAttribute("data-desc")) metaDesc.setAttribute("content", view.getAttribute("data-desc"));
    closeMenu();
    onPage(page);
    const anchor = h && h.anchor ? document.getElementById(h.anchor) : null;
    if (anchor) requestAnimationFrame(() => anchor.scrollIntoView());
    else window.scrollTo(0, 0);
    if (typeof window.gtag === "function") window.gtag("event", "page_view", { page_title: document.title, page_location: location.href });
  };

  hydrate(document);
  if (SPA) {
    window.addEventListener("hashchange", route);
    route();
  } else {
    onPage(currentPage());
  }
  consent();
})();
