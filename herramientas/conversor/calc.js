/* Conversor CUP ↔ USD ↔ MLC con margen por divisa · BodegaControl
   Sin red y sin almacenamiento: las tasas son las que escribe el usuario. */

(function () {
  "use strict";

  var campos = {
    tasaUsd: document.getElementById("tasa-usd"),
    margenUsd: document.getElementById("margen-usd"),
    tasaMlc: document.getElementById("tasa-mlc"),
    margenMlc: document.getElementById("margen-mlc"),
    monto: document.getElementById("monto"),
    desde: document.getElementById("desde"),
    hacia: document.getElementById("hacia"),
    resultado: document.getElementById("resultado")
  };

  var NOMBRE = { CUP: "CUP", USD: "USD", MLC: "MLC" };

  function miles(n, decimales) {
    var d = decimales == null ? 2 : decimales;
    var fijo = Math.abs(n).toFixed(d);
    var partes = fijo.split(".");
    partes[0] = partes[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    return (n < 0 ? "−" : "") + partes.join(",");
  }

  function simbolo(divisa) {
    return divisa === "CUP" ? "$" : "";
  }

  function efectiva(tasa, margen) {
    if (isNaN(tasa) || tasa <= 0) return null;
    var m = isNaN(margen) ? 0 : margen;
    return tasa * (1 + m / 100);
  }

  function calcular() {
    var usd = efectiva(parseFloat(campos.tasaUsd.value), parseFloat(campos.margenUsd.value));
    var mlc = efectiva(parseFloat(campos.tasaMlc.value), parseFloat(campos.margenMlc.value));
    var monto = parseFloat(campos.monto.value);
    var desde = campos.desde.value;
    var hacia = campos.hacia.value;

    var html = "";

    if (usd === null || mlc === null) {
      campos.resultado.innerHTML =
        '<p class="error">Pon una tasa mayor que cero para el dólar y para el MLC.</p>';
      return;
    }
    if (isNaN(monto) || monto < 0) {
      campos.resultado.innerHTML =
        '<p class="aviso">Escribe un monto para convertir.</p>';
      return;
    }

    if (desde === hacia) {
      html += '<dl><div class="destacado"><dt>Mismo monto</dt><dd>' +
        simbolo(desde) + miles(monto) + " " + NOMBRE[hacia] + "</dd></div></dl>";
      campos.resultado.innerHTML = html;
      return;
    }

    /* 1) llevar el monto a CUP */
    var enCup;
    var detalleOrigen = "";
    if (desde === "CUP") {
      enCup = monto;
      detalleOrigen = miles(monto) + " CUP (ya está en pesos)";
    } else {
      var tasaOrigen = desde === "USD" ? usd : mlc;
      enCup = monto * tasaOrigen;
      detalleOrigen = miles(monto) + " " + NOMBRE[desde] + " × " + miles(tasaOrigen) + " CUP = " + miles(enCup) + " CUP";
    }

    /* 2) de CUP a la divisa de destino */
    var salida;
    var detalleDestino = "";
    if (hacia === "CUP") {
      salida = enCup;
    } else {
      var tasaDestino = hacia === "USD" ? usd : mlc;
      salida = enCup / tasaDestino;
      detalleDestino = miles(enCup) + " CUP ÷ " + miles(tasaDestino) + " CUP = " + miles(salida) + " " + NOMBRE[hacia];
    }

    var decimalesSalida = hacia === "CUP" ? 2 : 2;
    html += "<dl>";
    html += '<div class="destacado"><dt>Resultado</dt><dd>' +
      simbolo(hacia) + miles(salida, decimalesSalida) + " " + NOMBRE[hacia] + "</dd></div>";
    html += "<dt>Tasa USD efectiva</dt><dd>" + miles(usd) + " CUP</dd>";
    html += "<dt>Tasa MLC efectiva</dt><dd>" + miles(mlc) + " CUP</dd>";
    html += "</dl>";

    html += '<p class="exito">' + detalleOrigen +
      (detalleDestino ? "<br>" + detalleDestino : "") + "</p>";

    if (desde !== "CUP" && hacia !== "CUP") {
      html += '<p class="aviso">Convertir entre dos divisas distintas pasa siempre por el peso cubano: son dos operaciones, no una tasa directa.</p>';
    }

    campos.resultado.innerHTML = html;
  }

  Object.keys(campos).forEach(function (k) {
    if (k === "resultado") return;
    campos[k].addEventListener("input", calcular);
    campos[k].addEventListener("change", calcular);
  });

  calcular();
})();
