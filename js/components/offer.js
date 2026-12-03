/* ==========================================================================
   OFERTA — Reglas de la oferta limitada (los datos están en site-data.js).

   - Mientras la oferta está activa, marca <html> con .has-offer. El CSS usa
     esa marca para mostrar lo que lleva [data-offer-only] (p. ej. el aviso
     de Precios y Planes) y organisms.js pinta la barra <wco-offer-bar>.
   - Los precios con [data-entry-price="200"] se muestran rebajados: el
     anterior tachado y el nuevo. Solo los pagos de entrada llevan ese
     atributo: el mantenimiento, el editor y los extras no cambian.

   Al pasar la fecha de fin, todo vuelve solo a la normalidad.
   Se carga en el <head> SIN defer, antes de organisms.js.
   ========================================================================== */

(function () {
    "use strict";

    var WCO = (window.WCO = window.WCO || {});
    var offer = WCO.site.offer;

    function isActive() {
        return Date.now() < Date.parse(offer.endsAt);
    }

    function discountLabel() {
        return "-" + offer.percent + "%";
    }

    function discountedAmount(amount) {
        return Math.round(amount * (100 - offer.percent)) / 100;
    }

    // 125 → "125€" · 12.5 → "12,50€" (mismo formato que el resto de la web).
    function formatEuros(amount) {
        var hasCents = amount % 1 !== 0;

        return amount.toLocaleString("es-ES", {
            minimumFractionDigits: hasCents ? 2 : 0,
            maximumFractionDigits: 2
        }) + "€";
    }

    function offerPriceHtml(amount) {
        return (
            '<span class="offer-price">' +
            '<span class="offer-price__before">' +
            '<s class="offer-price__old"><span class="visually-hidden">Antes: </span>' + formatEuros(amount) + "</s>" +
            '<span class="offer-price__badge">' + discountLabel() + "</span>" +
            "</span>" +
            '<span class="offer-price__now"><span class="visually-hidden">Ahora: </span>' +
            formatEuros(discountedAmount(amount)) + "</span>" +
            "</span>"
        );
    }

    function showEntryPricesDiscounted() {
        document.querySelectorAll("[data-entry-price]").forEach(function (element) {
            var amount = Number(element.getAttribute("data-entry-price"));
            element.innerHTML = offerPriceHtml(amount);
        });
    }

    WCO.offer = {
        isActive: isActive,
        discountLabel: discountLabel
    };

    if (!isActive()) return;

    document.documentElement.classList.add("has-offer");
    document.addEventListener("DOMContentLoaded", showEntryPricesDiscounted);
})();
