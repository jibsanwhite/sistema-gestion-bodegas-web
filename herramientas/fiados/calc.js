/* Calculadora de fiados y abonos · BodegaControl
   Todo el cálculo ocurre aquí; no hay red ni almacenamiento. */

(function () {
  "use strict";

  var cargos = document.getElementById("cargos");
  var abonos = document.getElementById("abonos");
  var resultado = document.getElementById("resultado");

  function dinero(n) {
    var negativo = n < 0;
    var s = String(Math.round(Math.abs(n)));
    s = s.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    return (negativo ? "−$" : "$") + s;
  }

  function fechaHoy() {
    var d = new Date();
    var m = String(d.getMonth() + 1).padStart(2, "0");
    var dia = String(d.getDate()).padStart(2, "0");
    return d.getFullYear() + "-" + m + "-" + dia;
  }

  function filaCargo(concepto, monto) {
    var li = document.createElement("li");
    var c = document.createElement("input");
    c.type = "text";
    c.placeholder = "Concepto";
    c.value = concepto || "";
    c.setAttribute("aria-label", "Concepto del fiado");
    var m = document.createElement("input");
    m.type = "number";
    m.min = "0";
    m.step = "0.01";
    m.inputMode = "decimal";
    m.placeholder = "Monto";
    m.value = monto != null ? monto : "";
    m.setAttribute("aria-label", "Monto del fiado en CUP");
    var q = document.createElement("button");
    q.type = "button";
    q.className = "quitar";
    q.textContent = "×";
    q.setAttribute("aria-label", "Quitar este fiado");
    q.addEventListener("click", function () {
      if (cargos.children.length > 1) li.remove(); else { c.value = ""; m.value = ""; }
      calcular();
    });
    li.appendChild(c); li.appendChild(m); li.appendChild(q);
    c.addEventListener("input", calcular);
    m.addEventListener("input", calcular);
    cargos.appendChild(li);
    return li;
  }

  function filaAbono(monto) {
    var li = document.createElement("li");
    var c = document.createElement("input");
    c.type = "text";
    c.placeholder = "Nota";
    c.setAttribute("aria-label", "Nota del abono");
    var m = document.createElement("input");
    m.type = "number";
    m.min = "0";
    m.step = "0.01";
    m.inputMode = "decimal";
    m.placeholder = "Monto";
    m.value = monto != null ? monto : "";
    m.setAttribute("aria-label", "Monto del abono en CUP");
    var q = document.createElement("button");
    q.type = "button";
    q.className = "quitar";
    q.textContent = "×";
    q.setAttribute("aria-label", "Quitar este abono");
    q.addEventListener("click", function () {
      if (abonos.children.length > 1) li.remove(); else { c.value = ""; m.value = ""; }
      calcular();
    });
    li.appendChild(c); li.appendChild(m); li.appendChild(q);
    c.addEventListener("input", calcular);
    m.addEventListener("input", calcular);
    abonos.appendChild(li);
    return li;
  }

  function sumaDe(lista, selector) {
    var total = 0;
    var hay = false;
    Array.prototype.forEach.call(lista.querySelectorAll(selector), function (input) {
      var v = parseFloat(input.value);
      if (!isNaN(v) && v > 0) { total += v; hay = true; }
    });
    return { total: total, hay: hay };
  }

  function hoySinHora() {
    var d = new Date();
    return new Date(d.getFullYear(), d.getMonth(), d.getDate());
  }

  function calcular() {
    var fiado = sumaDe(cargos, 'input[type="number"]');
    var abonado = sumaDe(abonos, 'input[type="number"]');
    var saldo = Math.round((fiado.total - abonado.total) * 100) / 100;

    var html = "<dl>";
    html += "<dt>Total fiado</dt><dd>" + dinero(fiado.total) + "</dd>";
    html += "<dt>Total abonado</dt><dd>" + dinero(abonado.total) + "</dd>";

    if (!fiado.hay) {
      html += "</dl>";
      html += '<p class="aviso">Escribe al menos un fiado con su monto para ver el saldo.</p>';
      resultado.innerHTML = html;
      return;
    }

    if (saldo < 0) {
      html += "</dl>";
      html += '<p class="exito">El cliente ha abonado ' + dinero(Math.abs(saldo)) +
              ' más de lo que debía. Queda a su favor, o falta anotar un fiado.</p>';
      resultado.innerHTML = html;
      return;
    }

    var pagado = fiado.total > 0 ? (abonado.total / fiado.total) * 100 : 0;
    html += "<dt>Porcentaje pagado</dt><dd>" + Math.round(pagado) + " %</dd>";

    /* Días transcurridos desde el primer fiado */
    var campoFecha = document.getElementById("fecha");
    var dias = null;
    if (campoFecha && campoFecha.value) {
      var partes = campoFecha.value.split("-");
      var desde = new Date(+partes[0], +partes[1] - 1, +partes[2]);
      var dif = Math.floor((hoySinHora() - desde) / 86400000);
      if (!isNaN(dif) && dif >= 0) dias = dif;
    }
    if (dias !== null) {
      html += "<dt>Días desde el primer fiado</dt><dd>" + dias + "</dd>";
    }

    html += '<div class="destacado"><dt>Saldo pendiente</dt><dd>' + dinero(saldo) + "</dd></div>";

    var meta = parseInt(document.getElementById("meta").value, 10);
    if (!isNaN(meta) && meta > 0 && saldo > 0) {
      var porDia = saldo / meta;
      html += "<dt>Para quedar limpio en " + meta + " días</dt><dd>" + dinero(porDia) + " al día</dd>";
      html += "<dt>… o por semana</dt><dd>" + dinero(porDia * 7) + "</dd>";
    }
    html += "</dl>";

    if (saldo > 0 && pagado < 25 && dias !== null && dias > 30) {
      html += '<p class="aviso">Lleva ' + dias + ' días debiendo y ha pagado el ' +
              Math.round(pagado) + " %. Antes de fiar de nuevo, conviene acordar un abono concreto.</p>";
    }

    html += '<button type="button" class="enlace" id="copiar">Copiar resumen para WhatsApp</button>';
    resultado.innerHTML = html;

    var boton = document.getElementById("copiar");
    if (boton) {
      boton.addEventListener("click", function () {
        var nombre = (document.getElementById("cliente").value || "").trim();
        var texto = (nombre ? nombre + ": " : "") +
          "fiado " + dinero(fiado.total) +
          ", abonado " + dinero(abonado.total) +
          ", debe " + dinero(saldo) + ".";
        if (!navigator.clipboard) { alert(texto); return; }
        navigator.clipboard.writeText(texto).then(function () {
          boton.textContent = "Copiado";
          setTimeout(function () { boton.textContent = "Copiar resumen para WhatsApp"; }, 1800);
        });
      });
    }
  }

  /* Arranque */
  var campoFecha = document.getElementById("fecha");
  if (campoFecha) campoFecha.value = fechaHoy();
  filaCargo("", null);
  filaAbono(null);

  document.getElementById("mas-cargo").addEventListener("click", function () { filaCargo("", null); calcular(); });
  document.getElementById("mas-abono").addEventListener("click", function () { filaAbono(null); calcular(); });
  document.getElementById("meta").addEventListener("input", calcular);
  if (campoFecha) campoFecha.addEventListener("change", calcular);

  calcular();
})();