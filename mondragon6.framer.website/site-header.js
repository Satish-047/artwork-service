(function () {
  if (document.querySelector(".site-header")) return;

  var path = location.pathname.replace(/\/index\.html$/, "/").replace(/\.html$/, "");
  if (path.length > 1 && path.endsWith("/")) path = path.slice(0, -1);
  if (path === "") path = "/";

  var links = [
    ["Work", "/works"],
    ["Services", "/#services"],
    ["About", "/studio"],
    ["Contact", "/contact"]
  ];

  function isCurrent(href) {
    if (href === "/works") return path === "/works" || path.indexOf("/works/") === 0;
    if (href === "/studio") return path === "/studio";
    if (href === "/contact") return path === "/contact";
    if (href === "/#services") return path === "/" && location.hash === "#services";
    return false;
  }

  var header = document.createElement("header");
  header.className = "site-header";

  var logo = document.createElement("a");
  logo.className = "site-logo";
  logo.href = "/";
  logo.setAttribute("aria-label", "Stereo home");
  logo.appendChild(document.createTextNode("S"));
  logo.appendChild(document.createElement("span"));
  logo.appendChild(document.createTextNode("S"));

  var nav = document.createElement("nav");
  nav.className = "site-nav";
  nav.setAttribute("aria-label", "Primary");

  links.forEach(function (item) {
    var a = document.createElement("a");
    a.href = item[1];
    a.textContent = item[0];
    if (isCurrent(item[1])) a.className = "is-active";
    nav.appendChild(a);
  });

  var menu = document.createElement("button");
  menu.className = "site-menu";
  menu.type = "button";
  menu.textContent = "Menu";
  menu.setAttribute("aria-expanded", "false");
  menu.addEventListener("click", function () {
    var open = header.classList.toggle("is-open");
    menu.setAttribute("aria-expanded", open ? "true" : "false");
  });

  header.appendChild(logo);
  header.appendChild(nav);
  header.appendChild(menu);
  document.body.prepend(header);
  function updateHeaderBackground() {
    header.classList.toggle("is-scrolled", window.scrollY > 32);
  }
  updateHeaderBackground();
  window.addEventListener("scroll", updateHeaderBackground, { passive: true });
})();
