// DADOS DO SALÃO
const CONFIG = {
  salon: {
    name: "D’Mattos",
    fullName: "D’Mattos Salão de Beleza",
    descriptor: "Salão de Beleza",
    city: "Juazeiro do Norte",
    state: "CE",
    neighborhood: "Lagoa Seca",
    address: "Rua Genário de Oliveira, 565A",
    postalCode: "",
    whatsapp: "558821561473",
    phoneDisplay: "(88) 2156-1473",
    instagram: "https://www.instagram.com/dmattos___/",
    hours: [
      {
        days: "Segunda a sábado",
        time: "8h às 18h"
      }
    ]
  },

  seo: {
    title: "D’Mattos Salão de Beleza - Lagoa Seca, Juazeiro do Norte",
    description:
      "Cabelo, unhas, maquiagem e cuidados de beleza no D’Mattos. Rua Genário de Oliveira, 565A, Lagoa Seca, Juazeiro do Norte. Agende pelo WhatsApp.",
    canonical: "",
    image: "",
    imageAlt: "D’Mattos Salão de Beleza"
  },

  booking: {
    label: "Agendar pelo WhatsApp",
    general:
      "Olá! Gostaria de saber mais sobre os serviços e consultar valores no D’Mattos Salão de Beleza.",
    service:
      "Olá! Gostaria de saber mais sobre {service}, consultar valores e agendar no D’Mattos Salão de Beleza.",
    unavailableTitle: "Agendamento pelo WhatsApp",
    unavailable:
      "O contato do salão ainda não está disponível. Tente novamente depois que o número for cadastrado.",
    close: "Fechar"
  },

  navigation: {
    label: "Navegação principal",
    open: "Abrir menu",
    close: "Fechar menu",
    links: [
      { label: "Serviços", href: "#servicos" },
      { label: "O salão", href: "#salao" },
      { label: "Trabalhos", href: "#trabalhos" },
      { label: "Contato", href: "#contato" }
    ]
  },

  copy: {
    skip: "Pular para o conteúdo",

    hero: {
      location: "Lagoa Seca · Juazeiro do Norte, CE",
      title: "Beleza e sofisticação em cada experiência",
      text: "Do corte à maquiagem, escolha seu cuidado e converse com a equipe.",
      cta: "Agendar pelo WhatsApp",
      note: "Segunda a sábado, das 8h às 18h."
    },

    services: {
      label: "Serviços",
      title: "O que você procura hoje?",
      text:
        "Cabelo, unhas, rosto e corpo. Escolha um serviço para consultar valores e horários pelo WhatsApp.",
      filterLabel: "Filtrar serviços",
      pricePrefix: "a partir de",
      locale: "pt-BR",
      currency: "BRL",
      single: "serviço disponível",
      plural: "serviços disponíveis",
      note:
        "Consulte os valores e os detalhes de cada procedimento diretamente com a equipe."
    },

    about: {
      label: "O salão",
      title: "Seu atendimento no D’Mattos",
      paragraphs: [
        "O D’Mattos Salão de Beleza fica em Lagoa Seca, em Juazeiro do Norte. Reúne serviços para cabelo, unhas, maquiagem e outros cuidados no mesmo endereço.",
        "Conte à equipe o que você procura. Pelo WhatsApp, você pode tirar dúvidas sobre os procedimentos, consultar valores e combinar seu atendimento."
      ],
      differences: [
        {
          title: "Diferentes cuidados no mesmo lugar",
          text:
            "Serviços de cabelo, unhas, sobrancelhas, cílios, depilação e massagem."
        },
        {
          title: "Conversa antes de agendar",
          text:
            "Consulte o valor e os detalhes do procedimento escolhido com a equipe."
        },
        {
          title: "De segunda a sábado",
          text: "Atendimento das 8h às 18h, em Lagoa Seca."
        }
      ]
    },

    space: {
      label: "D’Mattos Salão de Beleza",
      title: "Cabelo e cuidados de beleza no mesmo endereço",
      text:
        "Estamos na Rua Genário de Oliveira, 565A, em Lagoa Seca, Juazeiro do Norte."
    },

    gallery: {
      label: "Trabalhos",
      title: "Inspirações para o seu atendimento",
      text:
        "Traga uma referência e converse com a equipe sobre o resultado que você procura.",
      enlarge: "Ampliar foto",
      close: "Fechar foto"
    },

    team: {
      label: "Equipe",
      title: "Quem atende você",
      text:
        "Conheça as especialidades de cada profissional antes de escolher seu atendimento.",
      experience: "anos de experiência"
    },

    faq: {
      label: "Dúvidas",
      title: "Antes de agendar"
    },

    contact: {
      label: "Contato",
      title: "Encontre o D’Mattos",
      address: "Endereço",
      hours: "Horários",
      phone: "Fale com a equipe",
      cta: "Consultar horários",
      directions: "Ver rota no mapa",
      instagram: "Instagram",
      mapTitle: "Mapa do D’Mattos Salão de Beleza em Lagoa Seca",
      mapPlaceholder: "Localização",
      mapNote:
        "O mapa aparece aqui depois que o endereço for confirmado."
    },

    footer: {
      signature: "Cabelo, unhas e cuidados de beleza em Lagoa Seca.",
      top: "Voltar ao início",
      credit: "",
      notice: ""
    },

    noscript:
      "Ative o JavaScript para carregar os serviços, os contatos e as informações do salão."
  },

  categories: [
    { id: "todos", label: "Todos" },
    { id: "cabelo", label: "Cabelo" },
    { id: "unhas", label: "Unhas" },
    { id: "rosto", label: "Rosto e maquiagem" },
    { id: "corpo", label: "Corpo" }
  ],

  services: [
    {
      name: "Unhas",
      category: "unhas",
      description:
        "Consulte as opções de cuidado e acabamento para as unhas."
    },
    {
      name: "Spa dos pés",
      category: "unhas",
      description:
        "Converse com a equipe sobre as etapas do cuidado para os pés."
    },
    {
      name: "Unhas de gel e fibra",
      category: "unhas",
      description:
        "Consulte aplicação, manutenção, formatos e acabamentos."
    },
    {
      name: "Escova",
      category: "cabelo",
      description:
        "Combine a finalização de acordo com seu cabelo e sua preferência."
    },
    {
      name: "Mechas",
      category: "cabelo",
      description:
        "Conte seu histórico capilar e leve uma referência da cor desejada."
    },
    {
      name: "Hidratações",
      category: "cabelo",
      description:
        "Converse sobre os cuidados indicados para as necessidades dos fios."
    },
    {
      name: "Babyliss",
      category: "cabelo",
      description:
        "Ondas e cachos para a finalização do seu penteado."
    },
    {
      name: "Botox capilar",
      category: "cabelo",
      description:
        "Consulte a indicação e os detalhes do procedimento para seus fios."
    },
    {
      name: "Progressiva",
      category: "cabelo",
      description:
        "Informe seu histórico químico e consulte a avaliação necessária."
    },
    {
      name: "Sobrancelhas",
      category: "rosto",
      description:
        "Consulte as técnicas disponíveis e combine o resultado desejado."
    },
    {
      name: "Cílios",
      category: "rosto",
      description:
        "Saiba quais técnicas estão disponíveis e como funciona a manutenção."
    },
    {
      name: "Depilação",
      category: "corpo",
      description:
        "Consulte as áreas atendidas e os cuidados antes da sessão."
    },
    {
      name: "Massagem",
      category: "corpo",
      description:
        "Converse com a equipe sobre as opções e a duração das sessões."
    },
    {
      name: "Maquiagem",
      category: "rosto",
      description:
        "Conte qual é a ocasião e leve uma referência da produção desejada."
    }
  ],

  team: [],

  faq: [
    {
      question: "Como faço para agendar?",
      answer:
        "Toque em Agendar pelo WhatsApp ou escolha um serviço na lista. A equipe informa os valores e os horários disponíveis. O agendamento é confirmado na conversa."
    },
    {
      question: "Como consultar os valores?",
      answer:
        "Escolha o procedimento e envie a mensagem pelo WhatsApp. A equipe informa o valor e, quando necessário, orienta sobre a avaliação antes de confirmar o atendimento."
    },
    {
      question: "Quais são as formas de pagamento?",
      answer:
        "Consulte as formas de pagamento e as condições disponíveis com a equipe pelo WhatsApp antes de agendar."
    },
    {
      question: "Como cancelar ou remarcar?",
      answer:
        "Avise pelo WhatsApp assim que souber que não poderá comparecer. A equipe informa as condições e verifica outro horário com você."
    },
    {
      question: "O que preciso informar antes do atendimento?",
      answer:
        "Diga qual serviço procura e informe alergias ou sensibilidades. Para procedimentos capilares, conte seu histórico químico. Se tiver, envie uma foto de referência."
    }
  ],

  // A pasta fotos deve ficar junto do index.html.
  images: {
    hero: {
      src: "fotos/principal.png",
      alt: "Penteado preso com mechas iluminadas realizado pelo D’Mattos",
      position: "center 35%"
    },
    wide: {
      src: "fotos/destaque.png",
      alt: "Cabelo com mechas e ondas finalizado no salão",
      position: "center 45%"
    },
    gallery: [
      {
        src: "fotos/galeria-1.png",
        alt: "Penteado meio preso em cabelo longo acobreado",
        position: "center"
      },
      {
        src: "fotos/galeria-2.png",
        alt: "Coque baixo elegante com acabamento polido",
        position: "center"
      },
      {
        src: "fotos/galeria-3.png",
        alt: "Cabelo iluminado com ondas suaves",
        position: "center"
      }
    ]
  },

  map: {
    embedUrl:
      "https://www.google.com/maps?q=Rua%20Gen%C3%A1rio%20de%20Oliveira%2C%20565A%2C%20Lagoa%20Seca%2C%20Juazeiro%20do%20Norte%2C%20CE&output=embed",
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=Rua%20Gen%C3%A1rio%20de%20Oliveira%2C%20565A%2C%20Lagoa%20Seca%2C%20Juazeiro%20do%20Norte%2C%20CE"
  }
};

// FUNCIONAMENTO DO SITE
(() => {
  "use strict";

  const C = CONFIG;

  const $ = (selector, parent = document) =>
    parent.querySelector(selector);

  const $$ = (selector, parent = document) =>
    [...parent.querySelectorAll(selector)];

  const make = (tag, className, text) => {
    const element = document.createElement(tag);

    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;

    return element;
  };

  const at = (object, key) =>
    key.split(".").reduce((value, part) => value?.[part], object);

  // Permite fotos locais ao abrir o index.html no computador.
  const safeUrl = (value, data = false) => {
    if (!value) return "";

    if (
      data &&
      /^data:image\/(png|jpe?g|webp|gif|avif|svg\+xml)[;,]/i.test(value)
    ) {
      return value;
    }

    try {
      const url = new URL(value, document.baseURI);

      if (
        data &&
        url.protocol === "file:" &&
        !/^[a-z][a-z\d+.-]*:/i.test(value)
      ) {
        return url.href;
      }

      return ["https:", "http:"].includes(url.protocol)
        ? url.href
        : "";
    } catch {
      return "";
    }
  };

  $$("[data-copy]").forEach(element => {
    element.textContent = at(C.copy, element.dataset.copy) ?? "";
  });

  $$("[data-salon]").forEach(element => {
    element.textContent = C.salon[element.dataset.salon] ?? "";
  });

  document.title = C.seo.title;

  function meta(attribute, name, content) {
    let element = document.head.querySelector(
      `meta[${attribute}="${name}"]`
    );

    if (!content) {
      element?.remove();
      return;
    }

    if (!element) {
      element = make("meta");
      element.setAttribute(attribute, name);
      document.head.append(element);
    }

    element.content = content;
  }

  meta("name", "description", C.seo.description);
  meta(
    "name",
    "theme-color",
    getComputedStyle(document.documentElement)
      .getPropertyValue("--brand")
      .trim()
  );

  meta("property", "og:title", C.seo.title);
  meta("property", "og:description", C.seo.description);
  meta(
    "property",
    "og:site_name",
    `${C.salon.name} ${C.salon.descriptor}`
  );
  meta("property", "og:image", safeUrl(C.seo.image));
  meta(
    "property",
    "og:image:alt",
    C.seo.image ? C.seo.imageAlt : ""
  );
  meta("property", "og:url", safeUrl(C.seo.canonical));

  if (safeUrl(C.seo.canonical)) {
    const link = make("link");
    link.rel = "canonical";
    link.href = safeUrl(C.seo.canonical);
    document.head.append(link);
  }

  // Menu
  const nav = $("#nav");
  const navList = make("ul");

  nav.setAttribute("aria-label", C.navigation.label);

  C.navigation.links.forEach(item => {
    if (!/^#[a-z][\w-]*$/i.test(item.href)) return;

    const li = make("li");
    const anchor = make("a", "", item.label);

    anchor.href = item.href;
    li.append(anchor);
    navList.append(li);
  });

  nav.append(navList);

  const menu = $(".menu-toggle");
  const desktop = matchMedia("(min-width:1000px)");

  function setMenu(open) {
    nav.hidden = !open && !desktop.matches;
    menu.setAttribute("aria-expanded", String(open));
    menu.textContent = open
      ? C.navigation.close
      : C.navigation.open;
    menu.setAttribute("aria-label", menu.textContent);
  }

  setMenu(false);

  menu.addEventListener("click", () => {
    setMenu(menu.getAttribute("aria-expanded") !== "true");
  });

  desktop.addEventListener("change", () => setMenu(false));

  nav.addEventListener("click", event => {
    if (event.target.closest("a")) setMenu(false);
  });

  document.addEventListener("keydown", event => {
    if (
      event.key === "Escape" &&
      menu.getAttribute("aria-expanded") === "true"
    ) {
      setMenu(false);
      menu.focus();
    }
  });

  // Fotos
  const neutral =
    "data:image/svg+xml;charset=utf-8," +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1500"><rect width="1200" height="1500" fill="#e2e3de"/></svg>'
    );

  function photo(parent, item, eager = false) {
    const img = make("img", "salon-photo");

    img.alt = item.alt;
    img.width = 1200;
    img.height = 1500;
    img.loading = eager ? "eager" : "lazy";
    img.decoding = "async";
    img.style.objectPosition = item.position || "center";

    if (eager) img.fetchPriority = "high";

    img.addEventListener("error", () => {
      if (img.src !== neutral) img.src = neutral;
    });

    img.src = safeUrl(item.src, true) || neutral;
    parent.append(img);

    return img;
  }

  photo($("#hero-media"), C.images.hero, true);
  photo($("#wide-media"), C.images.wide);

  // WhatsApp
  const digits = String(C.salon.whatsapp).replace(/\D/g, "");
  const contactValid = /^\d{10,15}$/.test(digits);

  const message = (template, service = "") =>
    template
      .replace(/\{salon\}/g, C.salon.name)
      .replace(/\{service\}/g, service);

  const bookingUrl = service =>
    contactValid
      ? "https://wa.me/" +
        digits +
        "?text=" +
        encodeURIComponent(
          message(
            service ? C.booking.service : C.booking.general,
            service
          )
        )
      : "";

  function booking(element, service = "") {
    if (!element.textContent.trim()) {
      element.textContent = C.booking.label;
    }

    element.dataset.book = service;

    const url = bookingUrl(service);
    element.href = url || "#contato";

    if (url) {
      element.target = "_blank";
      element.rel = "noopener noreferrer";
    }

    if (service) {
      element.setAttribute(
        "aria-label",
        `${C.booking.label} - ${service}`
      );
    }
  }

  $("#floating-label").textContent = C.booking.label;
  $$("[data-book]").forEach(element => booking(element));

  $("#contact-dialog-title").textContent =
    C.booking.unavailableTitle;
  $("#contact-message").textContent = C.booking.unavailable;

  $("#contact-dialog .dialog-close").textContent =
    C.booking.close;
  $("#lightbox .dialog-close").textContent =
    C.copy.gallery.close;

  // Serviços
  C.services.forEach(item => {
    const row = make("article", "service-row");
    row.dataset.category = item.category;

    const info = make("div", "service-info");

    info.append(
      make("h3", "", item.name),
      make("p", "", item.description)
    );

    const anchor = make(
      "a",
      "service-book",
      C.booking.label
    );

    booking(anchor, item.name);
    row.append(info, anchor);
    $("#services-list").append(row);
  });

  const filters = $("#filters");
  filters.setAttribute(
    "aria-label",
    C.copy.services.filterLabel
  );

  function filter(category) {
    let count = 0;

    $$(".service-row").forEach(row => {
      row.hidden =
        category !== "todos" &&
        row.dataset.category !== category;

      if (!row.hidden) count++;
    });

    $$(".filter", filters).forEach(button => {
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.filter === category)
      );
    });

    $("#filter-status").textContent =
      count +
      " " +
      (count === 1
        ? C.copy.services.single
        : C.copy.services.plural);
  }

  C.categories.forEach(item => {
    const button = make("button", "filter", item.label);

    button.type = "button";
    button.dataset.filter = item.id;
    button.setAttribute("aria-controls", "services-list");
    button.addEventListener("click", () => filter(item.id));

    filters.append(button);
  });

  filter("todos");

  // Sobre o salão
  C.copy.about.paragraphs.forEach(text => {
    $("#about-paragraphs").append(
      make("p", "body-copy", text)
    );
  });

  C.copy.about.differences.forEach(item => {
    const li = make("li");

    li.append(
      make("h3", "", item.title),
      make("p", "", item.text)
    );

    $("#differences").append(li);
  });

  // Galeria
  C.images.gallery.forEach(item => {
    const button = make(
      "button",
      "gallery-button reveal"
    );

    button.type = "button";
    button.setAttribute(
      "aria-label",
      `${C.copy.gallery.enlarge} - ${item.alt}`
    );
    button.setAttribute("aria-haspopup", "dialog");

    const media = make("figure", "media");
    const img = photo(media, item);

    button.append(media);

    button.addEventListener("click", () => {
      $("#lightbox-image").src = img.src;
      $("#lightbox-image").alt = item.alt;
      $("#lightbox-caption").textContent = item.alt;
      $("#lightbox").showModal();
    });

    $("#gallery").append(button);
  });

  // Equipe
  C.team.forEach(item => {
    const article = make(
      "article",
      "team-member reveal"
    );

    const media = make("figure", "media team-media");
    photo(media, item.photo);

    article.append(
      media,
      make("h3", "", item.name),
      make("p", "", item.specialty),
      make(
        "p",
        "experience",
        `${item.years} ${C.copy.team.experience}`
      )
    );

    $("#team")?.append(article);
  });

  // Perguntas frequentes
  C.faq.forEach(item => {
    const details = make("details");

    details.append(
      make("summary", "", item.question),
      make("p", "", item.answer)
    );

    $("#questions").append(details);
  });

  // Contato
  $("#address").append(
    document.createTextNode(C.salon.address),
    make("br"),
    document.createTextNode(
      `${C.salon.neighborhood} · ${C.salon.city} - ${C.salon.state}`
    )
  );

  if (C.salon.postalCode) {
    $("#address").append(
      make("br"),
      document.createTextNode(C.salon.postalCode)
    );
  }

  C.salon.hours.forEach(item => {
    const li = make("li");

    li.append(
      make("span", "", item.days),
      make("span", "", item.time)
    );

    $("#hours").append(li);
  });

  if (contactValid) {
    $("#phone-block").hidden = false;
    $("#phone").href = `tel:+${digits}`;
    $("#phone").textContent =
      C.salon.phoneDisplay || `+${digits}`;
  }

  function external(selector, value) {
    const href = safeUrl(value);
    if (!href) return;

    const element = $(selector);
    element.href = href;
    element.target = "_blank";
    element.rel = "noopener noreferrer";
    element.hidden = false;
  }

  external("#directions", C.map.directionsUrl);
  external("#instagram", C.salon.instagram);

  // Mapa
  const mapUrl = safeUrl(C.map.embedUrl);

  const allowedMap =
    mapUrl &&
    /^(www\.)?(google\.[a-z.]+|maps\.google\.[a-z.]+|openstreetmap\.org)$/.test(
      new URL(mapUrl).hostname
    );

  if (allowedMap) {
    const iframe = make("iframe");

    iframe.src = mapUrl;
    iframe.title = C.copy.contact.mapTitle;
    iframe.loading = "lazy";
    iframe.referrerPolicy = "no-referrer-when-downgrade";
    iframe.setAttribute("allowfullscreen", "");

    $("#map").append(iframe);
  } else {
    const placeholder = make("div", "map-placeholder");

    placeholder.append(
      make("strong", "", C.copy.contact.mapPlaceholder),
      make("p", "", C.copy.contact.mapNote)
    );

    $("#map").append(placeholder);
  }

  // Janelas
  document.addEventListener("click", event => {
    if (
      event.target.closest("[data-book]") &&
      !contactValid
    ) {
      event.preventDefault();
      $("#contact-dialog").showModal();
    }
  });

  $$("dialog").forEach(dialog => {
    $(".dialog-close", dialog).addEventListener(
      "click",
      () => dialog.close()
    );

    dialog.addEventListener("click", event => {
      const rect = dialog.getBoundingClientRect();

      const outside =
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom;

      if (event.target === dialog && outside) {
        dialog.close();
      }
    });
  });

  // Entrada suave ao rolar
  const reduced = matchMedia(
    "(prefers-reduced-motion:reduce)"
  );

  if (
    "IntersectionObserver" in window &&
    !reduced.matches
  ) {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06 }
    );

    $$(".reveal").forEach(element => {
      observer.observe(element);
    });

    document.documentElement.classList.add("js-motion");

    reduced.addEventListener("change", event => {
      if (event.matches) {
        document.documentElement.classList.remove(
          "js-motion"
        );
        observer.disconnect();
      }
    });
  }
})();