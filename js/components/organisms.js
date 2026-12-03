/* ==========================================================================
   ORGANISMOS — Bloques completos que se repiten en todas las páginas:
   cabecera (skip-link + navbar + ventana de navegación móvil), pie y
   barra de la oferta limitada.

   Se registran como etiquetas propias para usarlas en el HTML:

       <wco-header current="precios.html"></wco-header>
       ...
       <wco-footer></wco-footer>
       <wco-offer-bar></wco-offer-bar>   (siempre la última del <body>)

   Al conectarse, cada etiqueta se sustituye por su HTML final, así el DOM
   queda idéntico al marcado de siempre y el CSS y js/navbar.js funcionan
   sin cambios. Este archivo se carga en el <head> SIN defer: las etiquetas
   quedan definidas antes de leer el <body> y se pintan a la vez que el resto
   de la página, sin parpadeos.
   ========================================================================== */

(function () {
    "use strict";

    var WCO = (window.WCO = window.WCO || {});
    var site = WCO.site;
    var atoms = WCO.atoms;
    var molecules = WCO.molecules;
    var offer = WCO.offer;

    var MENU_ID = "menu-movil";
    var CONTENT_ID = "contenido";

    // Texto de la página actual para el botón de móvil (incluye las legales).
    function currentLabel(currentHref) {
        var match = site.nav.concat(site.legal).filter(function (item) {
            return item.href === currentHref;
        })[0];

        return (match || site.nav[0]).label;
    }

    WCO.organisms = {
        // Barra flotante de escritorio + botón de la ventana en móvil.
        navbar: function (currentHref) {
            return (
                '<div class="navbar-scrim">' +
                '<nav class="navbar" aria-label="Navegación principal">' +
                atoms.brandLogo(site.brand) +
                molecules.navList(site.nav, "navbar", currentHref) +
                atoms.menuToggle(MENU_ID, currentLabel(currentHref)) +
                "</nav>" +
                "</div>"
            );
        },

        // Ventana de navegación de móvil (oculta con [hidden] hasta que se abre).
        pageMenu: function (currentHref) {
            return (
                '<div class="page-menu" id="' + MENU_ID + '" data-menu hidden>' +
                '<div class="page-menu__backdrop" data-menu-close></div>' +
                '<nav class="page-menu__panel" aria-label="Navegación móvil">' +
                atoms.eyebrow("Ir a") +
                molecules.navList(site.nav, "page-menu", currentHref) +
                molecules.menuContacts(site.contact) +
                "</nav>" +
                "</div>"
            );
        },

        // Cabecera completa de cada página.
        header: function (currentHref) {
            return atoms.skipLink(CONTENT_ID) + this.navbar(currentHref) + this.pageMenu(currentHref);
        },

        // Pie: marca, mapa del sitio, contacto, copyright y enlaces legales.
        footer: function () {
            var copyright = site.footer.copyright.replace("{year}", new Date().getFullYear());

            return (
                '<footer class="footer">' +
                '<div class="container">' +
                '<div class="footer__grid">' +
                "<div>" +
                '<p class="footer__brand-name"><a class="footer__brand-link" href="' + site.brand.home + '">' + atoms.escape(site.brand.name) + "</a></p>" +
                '<p class="footer__claim">' + atoms.escape(site.brand.claim) + "</p>" +
                "</div>" +
                molecules.footerColumn(site.footer.navHeading, molecules.navList(site.nav, "footer")) +
                molecules.footerColumn(site.footer.contactHeading, molecules.footerContacts(site.contact)) +
                "</div>" +
                '<div class="footer__bottom">' +
                "<p>" + atoms.escape(copyright) + "</p>" +
                molecules.legalNav(site.legal) +
                "</div>" +
                "</div>" +
                "</footer>"
            );
        },

        // Barra inferior de la oferta: título y descripción a la izquierda,
        // descuento a la derecha. Toda la barra lleva a Precios y Planes.
        offerBar: function () {
            var data = site.offer;
            var hiddenText = data.percent + "% de descuento. " + data.linkLabel;

            return (
                '<aside class="offer-bar" aria-label="' + atoms.escape(data.title) + '">' +
                '<a class="offer-bar__link" href="' + atoms.escape(data.href) + '">' +
                '<span class="offer-bar__inner">' +
                '<span class="offer-bar__text">' +
                '<strong class="offer-bar__title">' + atoms.escape(data.title) + "</strong>" +
                '<span class="offer-bar__description">' + atoms.escape(data.description) +
                ' <span class="offer-bar__arrow" aria-hidden="true">→</span></span>' +
                '<span class="visually-hidden">' + atoms.escape(hiddenText) + "</span>" +
                "</span>" +
                '<span class="offer-bar__discount" aria-hidden="true">' +
                '<span class="offer-3d">' + atoms.escape(offer.discountLabel()) + "</span>" +
                "</span>" +
                "</span>" +
                "</a>" +
                "</aside>"
            );
        }
    };

    // Página actual: la del atributo current="" o, si falta, la de la URL.
    function currentPage(element) {
        var explicit = element.getAttribute("current");
        if (explicit) return explicit;

        var file = window.location.pathname.split("/").pop() || site.brand.home;
        return /\.html?$/.test(file) ? file : file + ".html";
    }

    // Sustituye la etiqueta por el HTML generado.
    function replaceWith(element, html) {
        var template = document.createElement("template");
        template.innerHTML = html;
        element.replaceWith(template.content);
    }

    function define(name, render) {
        if (!window.customElements || customElements.get(name)) return;

        customElements.define(
            name,
            class extends HTMLElement {
                connectedCallback() {
                    replaceWith(this, render(this));
                }
            }
        );
    }

    define("wco-header", function (element) {
        return WCO.organisms.header(currentPage(element));
    });

    define("wco-footer", function () {
        return WCO.organisms.footer();
    });

    // Sin oferta activa la etiqueta se sustituye por nada.
    define("wco-offer-bar", function () {
        return offer.isActive() ? WCO.organisms.offerBar() : "";
    });
})();
