(function () {
  function addHeroIcons() {
    var hero = document.querySelector(".framer-196p8h-container");
    if (!hero) return;
    if (hero.querySelector(".hero-app-icons")) return;

    var icons = document.createElement("div");
    icons.className = "hero-app-icons";
    icons.setAttribute("aria-label", "Design tools: Photoshop, Illustrator, and CorelDRAW");

    [
      ["Photoshop", "/assets/photoshop-logo-transparent.png", "hero-app-icon--ps"],
      ["Illustrator", "/assets/illustrator-logo-transparent.png", "hero-app-icon--ai"],
      ["CorelDRAW", "/assets/coreldraw-logo-transparent.png", "hero-app-icon--corel"]
    ].forEach(function (item) {
      var img = document.createElement("img");
      img.className = "hero-app-icon " + item[2];
      img.src = item[1];
      img.alt = item[0];
      img.width = 64;
      img.height = 64;
      img.decoding = "async";
      icons.appendChild(img);
    });

    hero.appendChild(icons);
  }

  function start() {
    addHeroIcons();
    addHeroDecorations();
    addServicesDecorations();
    addContactDetails();
    addPolishedFooter();
    addReferenceTestimonials();
    updateLocation();
    updateReferenceCopy();
    var observer = new MutationObserver(function () {
      addHeroIcons();
      addHeroDecorations();
      addServicesDecorations();
      addContactDetails();
      addPolishedFooter();
      addReferenceTestimonials();
      updateLocation();
      updateContactCopy();
      updateReferenceCopy();
    });
    observer.observe(document.body, { childList: true, subtree: true });
    updateContactCopy();
  }

  function addHeroDecorations() {
    var hero = document.querySelector(".framer-196p8h-container");
    if (!hero) return;
    [
      ["Color palette", "/assets/color-palette-cutout.png", "hero-decoration hero-decoration--palette"],
      ["Pen tool", "/assets/pen-tool.png", "hero-decoration hero-decoration--pen"],
      ["Design tools", "/assets/side-toolbar-panel.png", "hero-decoration hero-decoration--left-tools"],
      ["Layers panel", "/assets/layers-side-panel.png", "hero-decoration hero-decoration--right-tools"],
      ["Pointer", "/artwork-services-assets/design-tools/cursor-pointer.svg", "hero-decoration hero-decoration--cursor"]
    ].forEach(function (item) {
      var hook = item[2].split(" ").pop();
      if (hero.querySelector("." + hook)) return;
      var img = document.createElement("img");
      img.className = item[2];
      img.src = item[1];
      img.alt = item[0];
      img.decoding = "async";
      hero.appendChild(img);
    });
  }

  function addContactDetails() {
    document.querySelectorAll(".framer-Jnb3b .framer-tki31k").forEach(function (container) {
      if (!container.querySelector(".stereo-contact-heading")) {
        var heading = document.createElement("div");
        heading.className = "stereo-contact-heading";
        heading.innerHTML = '<span class="stereo-contact-kicker">Have a project in mind?</span><h2>LET’S <span>CONTACT!</span></h2>';
        container.prepend(heading);
      }
      if (container.querySelector(".reference-contact-pen")) return;
      [
        ["reference-contact-pen", "/assets/contact-pen-nib.svg?v=3"],
        ["reference-contact-palette", "/assets/color-palette-cutout.png"]
      ].forEach(function (item) {
        var image = document.createElement("img");
        image.className = item[0];
        image.src = item[1];
        image.alt = "";
        image.setAttribute("aria-hidden", "true");
        container.appendChild(image);
      });
    });
  }

  function addPolishedFooter() {
    document.querySelectorAll(".framer-Yj4w2").forEach(function (section) {
      if (section.querySelector(".stereo-footer")) return;
      var footer = document.createElement("div");
      footer.className = "stereo-footer";
      footer.innerHTML =
        '<div class="stereo-footer-main">' +
          '<div class="stereo-footer-brand"><span class="stereo-footer-label">Independent creative studio</span><strong>STEREO</strong><span class="stereo-footer-description">Digital design studio</span></div>' +
          '<nav class="stereo-footer-nav" aria-label="Footer navigation"><span class="stereo-footer-label">Explore</span>' +
          '<a href="/">Home</a><a href="/works">Work</a><a href="/#services">Services</a><a href="/studio">Studio</a><a href="/contact">Contact</a></nav>' +
        '</div><div class="stereo-footer-bottom"><span>© 2026 Stereo Studio. All rights reserved.</span><a href="#top" class="stereo-back-top">Back to top ↑</a></div>';
      footer.querySelector(".stereo-back-top").addEventListener("click", function (event) {
        event.preventDefault();
        window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
      });
      section.appendChild(footer);
    });
  }

  function addServicesDecorations() {
    var section = document.querySelector(".framer-KOs5C");
    if (!section) return;
    var anchor = section.querySelector(".framer-d86y0m") || section;
    if (!anchor.id) anchor.id = "services";
    if (section.querySelector(".services-decoration--laptop")) return;
    [
      ["Silver laptop with design apps", "/assets/laptop-angle.png", "services-decoration services-decoration--laptop"],
      ["Transparent color swatch fan", "/assets/color-fan-cutout.png", "services-decoration services-decoration--palette"],
      ["Drawing tablet and stylus", "/assets/drawing-tablet-cutout.png", "services-decoration services-decoration--tablet"]
    ].forEach(function (item) {
      var img = document.createElement("img");
      img.src = item[1];
      img.alt = item[0];
      img.decoding = "async";
      if (item[2].includes("services-decoration--tablet")) {
        var tablet = document.createElement("div");
        tablet.className = item[2];
        var svgNS = "http://www.w3.org/2000/svg";
        var artwork = document.createElementNS(svgNS, "svg");
        artwork.setAttribute("class", "services-tablet-artwork");
        artwork.setAttribute("viewBox", "0 0 1536 1024");
        artwork.setAttribute("role", "img");
        artwork.setAttribute("aria-label", "Artwork Service");
        var lettering = document.createElementNS(svgNS, "image");
        lettering.setAttribute("href", "/assets/artwork-service-brush.png");
        lettering.setAttribute("x", "55");
        lettering.setAttribute("y", "90");
        lettering.setAttribute("width", "760");
        lettering.setAttribute("height", "380");
        var plane = document.createElementNS(svgNS, "g");
        plane.setAttribute("transform", "matrix(.83 -.315 .333 .807 400 378)");
        plane.appendChild(lettering);
        artwork.appendChild(plane);
        tablet.appendChild(img);
        tablet.appendChild(artwork);
        section.appendChild(tablet);
        return;
      }
      img.className = item[2];
      section.appendChild(img);
    });
  }

  function updateLocation() {
    document.querySelectorAll(".framer-JQPSN .framer-fved15 .framer-1ra28do p").forEach(function (p) {
      if (p.textContent !== "Based in UK") p.textContent = "Based in UK";
      var row = p.closest(".framer-fved15");
      var icon = row && row.querySelector(".framer-wb9o6z");
      if (!icon || icon.querySelector("[data-reference-location-pin]")) return;
      var pin = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      pin.setAttribute("viewBox", "0 0 24 24");
      pin.setAttribute("width", "18");
      pin.setAttribute("height", "22");
      pin.setAttribute("aria-hidden", "true");
      pin.setAttribute("data-reference-location-pin", "true");
      pin.style.cssText = "display:block;overflow:visible;color:currentColor";
      pin.innerHTML = '<path d="M12 22s-7-5.4-7-12a7 7 0 1 1 14 0c0 6.6-7 12-7 12Z" fill="none" stroke="#263841" stroke-width="1.8"/><circle cx="12" cy="10" r="2.3" fill="none" stroke="#263841" stroke-width="1.8"/>';
      icon.replaceChildren(pin);
    });
  }

  function addReferenceTestimonials() {
    var section = document.querySelector(".framer-5eqJn");
    if (!section || section.querySelector(".reference-testimonial-grid")) return;
    var cards = [
      {
        quote: "Outstanding creativity and attention to detail. The team truly understands our brand.",
        name: "Ravi Mehta",
        role: "Entrepreneur",
        image: "/_external/framerusercontent.com/images/8a6oTMiYR87vjNCpoX0dlWpCDvw.width_360_height_360.jpg"
      },
      {
        quote: "A reliable creative partner. They delivered beyond our expectations with fresh ideas and high quality work.",
        name: "Marco Cornetti",
        role: "Creative Director",
        image: "/_external/framerusercontent.com/images/G1G5W5fJLL2pu7wQiaz8PdsBrMM.width_360_height_360.jpg",
        featured: true
      },
      {
        quote: "Professional, creative, and always on time. A great experience from start to finish.",
        name: "James Ruddell",
        role: "Marketing Head",
        image: "/_external/framerusercontent.com/images/1gxNxJ2FVv0RaIwVXAWC6FWwGw.width_360_height_360.jpg"
      }
    ];
    var grid = document.createElement("div");
    grid.className = "reference-testimonial-grid";
    grid.setAttribute("aria-label", "Client testimonials");
    cards.forEach(function (item) {
      var card = document.createElement("article");
      card.className = "reference-testimonial-card" + (item.featured ? " is-featured" : "");
      var stars = document.createElement("div");
      stars.className = "reference-testimonial-stars";
      stars.textContent = "★★★★★";
      var quote = document.createElement("p");
      quote.className = "reference-testimonial-quote";
      quote.textContent = '“' + item.quote + '”';
      var avatar = document.createElement("img");
      avatar.className = "reference-testimonial-avatar";
      avatar.src = item.image;
      avatar.alt = "";
      avatar.width = 52;
      avatar.height = 52;
      var name = document.createElement("strong");
      name.className = "reference-testimonial-name";
      name.textContent = item.name;
      var role = document.createElement("span");
      role.className = "reference-testimonial-role";
      role.textContent = item.role;
      card.append(stars, quote, avatar, name, role);
      grid.appendChild(card);
    });
    var subtitle = section.querySelector(".framer-17xzzal");
    if (subtitle) subtitle.insertAdjacentElement("afterend", grid);
    else section.appendChild(grid);
  }

  function updateContactCopy() {
    document.querySelectorAll(".framer-JQPSN .framer-15c69w6 p").forEach(function (p) {
      if (p.dataset.referenceCopy === "true") return;
      p.replaceChildren(document.createTextNode("We create visual stories that move."));
      p.dataset.referenceCopy = "true";
    });
    document.querySelectorAll(".framer-JQPSN .framer-ilymdr p").forEach(function (p) {
      if (p.dataset.referenceCopy === "true") return;
      p.replaceChildren(document.createTextNode("Live"));
      p.dataset.referenceCopy = "true";
    });
    document.querySelectorAll(".framer-15c69w6 p, .framer-ilymdr p").forEach(function (p) {
      if (p.closest(".framer-JQPSN") || p.dataset.referenceFooterCopy === "true") return;
      p.replaceChildren(document.createTextNode(p.closest(".framer-ilymdr") ? "Live" : "Let's talk about your next project."));
      p.dataset.referenceFooterCopy = "true";
    });
  }

  function updateReferenceCopy() {
    var replacements = {
      "We have Expert Team members to serve you": "Years combined creative experience",
      "We help to get business with $90M+ funding": "Total views across our client projects",
      "We have more than 100+ Satisfied clients": "Brands and businesses supported",
      "Rating from our satisfied clients": "Average client satisfaction rate",
      "Since 2020": "Since 2023",
      "Our clients rave about our dedicated team, highlighting their expertise and commitment to excellence.": "See what our clients say about the creativity, quality, and results we deliver.",
      "We deeply appreciate the Brand Apart team for their outstanding work on the Jumbo rebrand. Your presence in the In Card team is highly valued.": "A reliable creative partner. They delivered beyond our expectations with fresh ideas and high quality work.",
      "We sincerely appreciate the Brand Apart team for their outstanding creativity and commitment during the rebranding process. Big Thanks!": "Outstanding creativity and attention to detail. The team truly understands our brand.",
      "We couldn’t have done this rebranding without the awesome help from the Brand Apart team. Your strategic ideas really made a difference!": "Professional, creative, and always on time. A great experience from start to finish.",
      "James McKnight": "Ravi Mehta",
      "Marta Johns": "James Ruddell",
      "CEO at Jumbo Inc.": "Creative Director",
      "CEO at Constructo": "Entrepreneur",
      "Manager at Flawello": "Marketing Head",
      "Goo TV": "3D TV",
      "© Stereo Studio. All Rights Reserved.": "© 2026 Stereo Studio. All Rights Reserved."
    };
    document.querySelectorAll([
      ".framer-akb84 p", ".framer-1xeqb4w p", ".framer-17xzzal p",
      ".framer-zy256i p", ".framer-ek157a p", ".framer-t6ekkp p",
      ".framer-13e1ofm p", ".framer-yae4ek p", ".framer-3qyo9u p",
      ".framer-1c873cs p", ".framer-fjmjrj p", ".framer-qjkzb3 p",
      "p", "h1", "h2", "h3", "h4", "span"
    ].join(",")).forEach(function (node) {
      var text = node.textContent.replace(/\s+/g, " ").trim();
      var replacement = replacements[text];
      if (!replacement || replacement === text) return;
      node.replaceChildren(document.createTextNode(replacement));
    });
  }

  // Framer hydrates the saved page asynchronously. Wait for its hero to
  // mount before modifying any of the nodes managed by React.
  function startAfterFramer() {
    var deadline = performance.now() + 10000;
    function waitForMount() {
      var hero = document.querySelector(".framer-JQPSN");
      var mounted = hero && hero.querySelector("canvas");
      if (mounted || (!hero && location.pathname !== "/") || performance.now() >= deadline) {
        requestAnimationFrame(function () { requestAnimationFrame(start); });
        return;
      }
      requestAnimationFrame(waitForMount);
    }
    waitForMount();
  }

  if (document.readyState === "complete") startAfterFramer();
  else window.addEventListener("load", startAfterFramer, { once: true });
})();
