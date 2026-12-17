(() => {
  document.documentElement.classList.add("js");
  // Traduções (js/i18n.js); sem ele, usa as chaves em português do próprio HTML
  const t = window.I18N ? window.I18N.t : (k) => k;
  const onLang = (fn) => document.addEventListener("langchange", fn);

  const nav = document.getElementById("nav");
  const toggle = document.getElementById("nav-toggle");
  const links = document.getElementById("nav-links");

  // Nav: fundo ao rolar
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 24);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Nav: menu mobile
  const setMenu = (open) => {
    links.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", t(open ? "menu.close" : "menu.open"));
  };
  onLang(() => setMenu(links.classList.contains("is-open")));
  setMenu(false);
  toggle.addEventListener("click", () => setMenu(!links.classList.contains("is-open")));
  links.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || !links.classList.contains("is-open")) return;
    setMenu(false);
    toggle.focus(); // devolve o foco a quem abriu o menu
  });

  // Tema claro/escuro (o tema inicial já foi aplicado por um script no <head>)
  const root = document.documentElement;
  const themeBtn = document.getElementById("theme-toggle");
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  const systemLight = window.matchMedia("(prefers-color-scheme: light)");
  const applyTheme = (theme) => {
    root.setAttribute("data-theme", theme);
    const label = t(theme === "light" ? "theme.toDark" : "theme.toLight");
    themeBtn.setAttribute("aria-label", label);
    themeBtn.title = label;
    if (themeMeta) themeMeta.content = theme === "light" ? "#f6f5f9" : "#000000";
  };
  const savedTheme = () => { try { return localStorage.getItem("theme"); } catch (e) { return null; } };
  applyTheme(root.getAttribute("data-theme") === "light" ? "light" : "dark");
  themeBtn.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    applyTheme(next);
    try { localStorage.setItem("theme", next); } catch (e) {}
  });
  // Sem escolha salva, acompanha a preferência do sistema
  systemLight.addEventListener("change", (e) => { if (!savedTheme()) applyTheme(e.matches ? "light" : "dark"); });
  onLang(() => applyTheme(root.getAttribute("data-theme") === "light" ? "light" : "dark"));

  // Links que abrem em nova aba: avisa leitores de tela
  // (refeito ao trocar de idioma, porque a tradução pode substituir o conteúdo do link)
  const addNewTabNotes = () => {
    document.querySelectorAll('a[target="_blank"]').forEach((a) => {
      if (a.querySelector(":scope > .newtab-note")) return;
      const note = document.createElement("span");
      note.className = "sr-only newtab-note";
      note.setAttribute("data-i18n", "a11y.newTab");
      note.textContent = t("a11y.newTab");
      a.appendChild(note);
    });
  };
  addNewTabNotes();
  onLang(addNewTabNotes);

  // Filtro de projetos
  const chips = document.querySelectorAll(".chip");
  const cards = document.querySelectorAll("#projects .card");
  const status = document.getElementById("filter-status");
  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const filter = chip.dataset.filter;
      chips.forEach((c) => {
        c.classList.toggle("is-active", c === chip);
        c.setAttribute("aria-pressed", String(c === chip));
      });
      let shown = 0;
      cards.forEach((card) => {
        const hide = filter !== "all" && card.dataset.cat !== filter;
        card.classList.toggle("is-hidden", hide);
        if (!hide) shown++;
      });
      if (status) status.textContent = t(shown === 1 ? "filter.one" : "filter.many", { n: shown, f: chip.textContent });
    });
  });
  onLang(() => { if (status) status.textContent = ""; });

  // Carrossel de projetos em destaque (montado a partir dos cards com data-featured)
  const carousel = document.getElementById("carousel");
  const featured = [...document.querySelectorAll("#projects .card[data-featured]")];
  if (carousel && featured.length) {
    const track = document.getElementById("carousel-track");
    const dotsWrap = document.getElementById("carousel-dots");
    const carouselStatus = document.getElementById("carousel-status");
    const n = featured.length;
    let active = 0;

    const slides = featured.map((card, i) => {
      const li = document.createElement("li");
      li.className = "slide";
      li.setAttribute("role", "group");
      li.setAttribute("aria-roledescription", t("carousel.slideRole"));
      li.setAttribute("aria-label", t("carousel.slide", { i: i + 1, n }));
      const link = card.cloneNode(true);
      link.className = "slide__link";
      link.removeAttribute("data-cat");
      link.removeAttribute("data-featured");
      link.removeAttribute("style");
      link.draggable = false;
      link.querySelector(".card__img").className = "slide__img";
      link.querySelector(".card__body").className = "slide__body";
      li.appendChild(link);
      track.appendChild(li);
      return li;
    });

    const dots = featured.map((card, i) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.setAttribute("aria-label", t("carousel.dot", { name: card.querySelector("h3").textContent }));
      dot.addEventListener("click", () => go(i, true));
      dotsWrap.appendChild(dot);
      return dot;
    });

    // dir = direção do último passo: os cards que saem vão para o lado do movimento
    // e os que entram chegam pelo lado oposto (nenhum atravessa o carrossel visível)
    const render = (dir = 1) => {
      slides.forEach((slide, i) => {
        let d = (((i - active) % n) + n) % n;     // 0 … n-1
        if (dir >= 0 ? d > 2 : d >= n - 2) d -= n; // avançando: -(n-3)…2 · voltando: -2…(n-3)
        slide.dataset.pos = Math.abs(d) <= 2 ? String(d) : d < 0 ? "far-l" : "far-r";
        const isActive = d === 0;
        // Só o slide central é navegável por teclado e lido por leitores de tela
        slide.setAttribute("aria-hidden", String(!isActive));
        slide.querySelector("a").tabIndex = isActive ? 0 : -1;
      });
      dots.forEach((dot, i) => dot.setAttribute("aria-current", String(i === active)));
    };

    // Saltos de mais de um projeto andam um passo de cada vez, encadeados
    let queue = null;
    const go = (i, announce) => {
      clearTimeout(queue);
      let steps = (((i - active) % n) + n) % n;
      if (steps > n / 2) steps -= n;               // caminho mais curto
      if (!steps) return;
      // Só leva o foco junto quando a pessoa navega pelo teclado (evita o contorno ao clicar com o mouse)
      const el = document.activeElement;
      const keyboardFocus = track.contains(el) && el.matches(":focus-visible");
      const dir = Math.sign(steps);
      const step = (left) => {
        active = (active + dir + n) % n;
        render(dir);
        if (left > 1) { queue = setTimeout(() => step(left - 1), 160); return; }
        // Chegou ao destino: foco (se veio do teclado) e anúncio para leitores de tela
        if (keyboardFocus) slides[active].querySelector("a").focus({ preventScroll: true });
        if (announce) carouselStatus.textContent = t("carousel.status", { name: slides[active].querySelector("h3").textContent, i: active + 1, n });
      };
      step(Math.abs(steps));
    };

    carousel.querySelectorAll(".carousel__arrow").forEach((btn) => {
      btn.addEventListener("click", () => go(active + Number(btn.dataset.dir), true));
    });
    carousel.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") { e.preventDefault(); go(active - 1, true); }
      if (e.key === "ArrowRight") { e.preventDefault(); go(active + 1, true); }
    });

    // Arrastar com mouse ou dedo: o carrossel acompanha o movimento e, ao soltar,
    // avança um ou mais projetos conforme a distância arrastada
    let startX = null, dx = 0, dragging = false, swiped = false;
    const endDrag = () => {
      if (startX === null) return;
      startX = null;
      track.classList.remove("is-dragging");
      track.style.transform = "";
      if (!dragging) return;
      dragging = false;
      const slideW = slides[active].offsetWidth || 1;
      const steps = Math.abs(dx) < 50 ? 0 : Math.sign(dx) * Math.max(1, Math.round(Math.abs(dx) / (slideW * 0.6)));
      if (steps) go(active - steps, true);
    };
    track.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      startX = e.clientX; dx = 0; dragging = false; swiped = false;
    });
    track.addEventListener("pointermove", (e) => {
      if (startX === null) return;
      dx = e.clientX - startX;
      if (!dragging && Math.abs(dx) > 6) {
        dragging = swiped = true;
        track.setPointerCapture(e.pointerId);
        track.classList.add("is-dragging");
      }
      if (dragging) track.style.transform = `translateX(${dx}px)`;
    });
    track.addEventListener("pointerup", endDrag);
    track.addEventListener("pointercancel", endDrag);
    track.addEventListener("dragstart", (e) => e.preventDefault());

    // Gesto horizontal no trackpad (dois dedos para os lados)
    let wheelAcc = 0, wheelLock = false;
    track.addEventListener("wheel", (e) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      if (wheelLock) return;
      wheelAcc += e.deltaX;
      if (Math.abs(wheelAcc) > 60) {
        go(active + (wheelAcc > 0 ? 1 : -1), true);
        wheelAcc = 0; wheelLock = true;
        setTimeout(() => { wheelLock = false; }, 700);
      }
    }, { passive: false });

    // Clicar num slide lateral traz ele para o centro em vez de abrir o link
    track.addEventListener("click", (e) => {
      const slide = e.target.closest(".slide");
      if (!slide) return;
      const i = slides.indexOf(slide);
      if (swiped || i !== active) {
        e.preventDefault();
        if (!swiped) go(i, true);
      }
      swiped = false;
    });

    // Troca de idioma: refaz os rótulos que o JS criou
    onLang(() => {
      slides.forEach((li, i) => {
        li.setAttribute("aria-roledescription", t("carousel.slideRole"));
        li.setAttribute("aria-label", t("carousel.slide", { i: i + 1, n }));
      });
      dots.forEach((dot, i) => dot.setAttribute("aria-label", t("carousel.dot", { name: featured[i].querySelector("h3").textContent })));
      carouselStatus.textContent = "";
    });

    render();
    carousel.hidden = false;

    // "Ver mais": mostra a lista completa com filtros
    const moreWrap = document.getElementById("more-wrap");
    const moreBtn = document.getElementById("more-toggle");
    const allProjects = document.getElementById("all-projects");
    allProjects.hidden = true;
    moreWrap.hidden = false;
    moreBtn.addEventListener("click", () => {
      const open = allProjects.hidden;
      allProjects.hidden = !open;
      moreBtn.setAttribute("aria-expanded", String(open));
      moreBtn.textContent = t(open ? "more.close" : "more.open");
    });
    const moreLabel = () => { moreBtn.textContent = t(allProjects.hidden ? "more.open" : "more.close"); };
    moreLabel();
    onLang(moreLabel);
  }

  // Animação de entrada
  const items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    items.forEach((el, i) => {
      el.style.transitionDelay = `${(i % 4) * 70}ms`;
      io.observe(el);
    });
  } else {
    items.forEach((el) => el.classList.add("is-visible"));
  }

  // Qualificações animadas no hero (digita, pausa, apaga, próxima)
  const typed = document.getElementById("typed");
  let roles = t("roles");
  if (!Array.isArray(roles)) roles = [typed ? typed.textContent : ""];
  if (typed && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    typed.textContent = roles[0];
    onLang(() => { roles = t("roles"); typed.textContent = roles[0]; });
  } else if (typed) {
    let role = 0, chars = 0, deleting = false, pending = null;
    // Novo idioma: termina de apagar o texto atual e recomeça do início com as qualificações traduzidas
    onLang(() => { pending = t("roles"); deleting = true; });
    const tick = () => {
      const text = roles[role];
      chars += deleting ? -1 : 1;
      typed.textContent = text.slice(0, chars);
      let delay = deleting ? 35 : 70;
      if (!deleting && chars === text.length) { deleting = true; delay = 1600; }
      else if (deleting && chars <= 0) {
        chars = 0; deleting = false; delay = 350;
        if (pending) { roles = pending; pending = null; role = 0; }
        else role = (role + 1) % roles.length;
      }
      setTimeout(tick, delay);
    };
    typed.textContent = "";
    setTimeout(tick, 600);
  }

  document.getElementById("year").textContent = new Date().getFullYear();
})();
