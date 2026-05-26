(function () {
  const data = window.SITE_DATA || SITE_DATA;

  const $ = (id) => document.getElementById(id);

  function setTheme() {
    const theme = data.theme || {};
    const root = document.documentElement;
    const map = {
      primary: "--primary",
      secondary: "--secondary",
      accent: "--accent",
      dark: "--dark",
      muted: "--muted",
      background: "--bg"
    };
    Object.entries(map).forEach(([key, cssVar]) => {
      if (theme[key]) root.style.setProperty(cssVar, theme[key]);
    });
  }

  function encodeMessage(message) {
    return encodeURIComponent(message || "Hi, saya nak order.");
  }

  function whatsappLink(message) {
    const phone = String(data.business.whatsappNumber || "").replace(/[^0-9]/g, "");
    return `https://wa.me/${phone}?text=${encodeMessage(message || data.business.whatsappMessage)}`;
  }

  function setText(id, value) {
    const el = $(id);
    if (el) el.textContent = value || "";
  }

  function setHref(id, href) {
    const el = $(id);
    if (el) el.href = href;
  }

  function renderBusiness() {
    const b = data.business;
    document.title = `${b.name} | Mini Website Demo`;
    setText("businessLogo", b.shortLogo || initials(b.name));
    setText("businessNameTop", b.name);
    setText("businessTaglineTop", b.tagline);
    setText("heroTitle", b.heroTitle || b.name);
    setText("heroDescription", b.heroDescription || b.tagline);
    setText("footerText", b.footer || `© ${b.name}`);

    const heroImg = $("heroImage");
    if (heroImg) {
      heroImg.src = b.heroImage;
      heroImg.alt = b.name;
    }

    const generalWA = whatsappLink();
    ["topWhatsapp", "heroOrder", "imageOrder", "stickyOrder"].forEach((id) => setHref(id, generalWA));
  }

  function initials(name) {
    return String(name || "NV")
      .split(" ")
      .filter(Boolean)
      .slice(0, 3)
      .map((word) => word[0])
      .join("")
      .toUpperCase();
  }

  function renderPromo() {
    const p = data.promo || {};
    setText("promoBadge", p.badge);
    setText("promoSmall", p.small);
    setText("promoTitle", p.title);
    setText("promoText", p.text);
  }

  function renderProducts() {
    const products = data.products || [];
    const grid = $("productGrid");
    if (!grid) return;
    setText("productCount", `${products.length} item`);
    grid.innerHTML = products.map((item) => {
      const message = `Hi, saya nak order ${item.name} ${item.price}. Boleh bagi detail?`;
      return `
        <article class="card">
          <img class="product-img" src="${escapeAttr(item.image)}" alt="${escapeAttr(item.name)}" loading="lazy" />
          <div class="card-body">
            <div class="product-top">
              <h4>${escapeHtml(item.name)}</h4>
              <div class="price">${escapeHtml(item.price)}</div>
            </div>
            <p class="desc">${escapeHtml(item.description)}</p>
            <a class="mini-order" href="${whatsappLink(message)}" target="_blank" rel="noopener">Order ${escapeHtml(item.name)}</a>
          </div>
        </article>
      `;
    }).join("");
  }

  function renderInfo() {
    const grid = $("infoGrid");
    if (!grid) return;
    grid.innerHTML = (data.info || []).map((item) => `
      <div class="info">
        <b>${escapeHtml(item.title)}</b>
        <span>${escapeHtml(item.text)}</span>
      </div>
    `).join("");
  }

  function renderTestimonials() {
    const grid = $("testimonialGrid");
    if (!grid) return;
    grid.innerHTML = (data.testimonials || []).map((item) => `
      <div class="quote">
        <p>“${escapeHtml(item.text)}”</p>
        <b>- ${escapeHtml(item.name)}</b>
      </div>
    `).join("");
  }

  function renderFaq() {
    const grid = $("faqGrid");
    if (!grid) return;
    grid.innerHTML = (data.faq || []).map((item) => `
      <div class="faq-item">
        <b>${escapeHtml(item.question)}</b>
        <span>${escapeHtml(item.answer)}</span>
      </div>
    `).join("");
  }

  function renderSocial() {
    const wrap = $("socialLinks");
    if (!wrap) return;
    const social = data.social || {};
    const labels = { tiktok: "TikTok", instagram: "Instagram", facebook: "Facebook" };
    wrap.innerHTML = Object.entries(social)
      .filter(([, url]) => url)
      .map(([key, url]) => `<a href="${escapeAttr(url)}" target="_blank" rel="noopener">${labels[key] || key}</a>`)
      .join("");
  }

  function escapeHtml(value) {
    return String(value || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function escapeAttr(value) {
    return escapeHtml(value).replace(/`/g, "&#096;");
  }

  function init() {
    setTheme();
    renderBusiness();
    renderPromo();
    renderProducts();
    renderInfo();
    renderTestimonials();
    renderFaq();
    renderSocial();
  }

  init();
})();
