/* ==========================================================================
   SITE DATA — Única fuente de verdad del contenido compartido.

   Cambia aquí un enlace, un teléfono o el texto del pie y se actualiza en
   todas las páginas (navbar, menú móvil y footer leen de este objeto).
   ========================================================================== */

(function () {
    "use strict";

    var WCO = (window.WCO = window.WCO || {});

    WCO.site = {
        brand: {
            name: "WebCartaOnline",
            home: "index.html",
            logo: "Recursos/img/Logo/Logotipo.png",
            claim: "Webs rápidas y cuidadas para negocios que quieren dar el siguiente paso."
        },

        // Orden y textos del menú: se usan en la barra, el menú móvil y el pie.
        nav: [
            { href: "index.html", label: "Inicio" },
            { href: "plantillas.html", label: "Plantillas" },
            { href: "como-trabajamos.html", label: "Cómo trabajamos" },
            { href: "conoce-el-editor.html", label: "Conoce el editor" },
            { href: "precios.html", label: "Precios y Planes" },
            { href: "faqs.html", label: "FAQs" }
        ],

        contact: [
            { href: "mailto:webcartaonline@gmail.com", label: "webcartaonline@gmail.com" },
            { href: "tel:+34722207215", label: "+34 722-207-215" }
        ],

        // Páginas legales: enlaces discretos en la franja inferior del pie.
        legal: [
            { href: "aviso-legal.html", label: "Aviso legal" },
            { href: "privacidad.html", label: "Privacidad" }
        ],

        // Oferta limitada. Mientras está activa se ve la barra inferior en
        // todas las páginas y los pagos de entrada salen rebajados en
        // Precios y Planes (js/components/offer.js). Al pasar endsAt todo
        // vuelve solo a la normalidad. Para otra oferta, cambia estos datos.
        offer: {
            percent: 50,
            // Termina al acabar el 31 de enero de 2027 (hora de España).
            endsAt: "2027-02-01T00:00:00+01:00",
            title: "Oferta limitada",
            // \u00a0 es un espacio que impide partir "31 de enero" en dos líneas.
            description: "Pago de entrada a mitad de precio hasta el 31\u00a0de\u00a0enero",
            href: "precios.html#oferta",
            linkLabel: "Ver precios y planes"
        },

        footer: {
            navHeading: "Navegación",
            contactHeading: "Contacto",
            // {year} se sustituye por el año en curso.
            copyright: "© {year} WebCartaOnline. Todos los derechos reservados."
        }
    };
})();
