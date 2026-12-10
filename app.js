/* BodegaControl · demostración
   Sin manejadores en línea: el panel privado sirve con CSP estricta
   (script-src 'self'), así que todo el comportamiento vive aquí. */

(function () {
  "use strict";

  var D = window.DEMO;
  if (!D) return;

  /* Millares con punto: en Cuba se lee "1.200", y toLocaleString("es") depende
     del ICU del navegador, así que se agrupa a mano para que no cambie nunca. */
  function fmt(n) {
    var s = String(Math.round(n));
    return "$" + s.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  }

  function el(tag, clase, texto) {
    var n = document.createElement(tag);
    if (clase) n.className = clase;
    if (texto != null) n.textContent = texto;
    return n;
  }

  function plural(cantidad, unidad) {
    if (unidad === "unidad") return cantidad + (cantidad === 1 ? " unidad" : " unidades");
    return cantidad + " " + unidad;
  }

  /* ---------- Panel ---------- */
  function pintarGrafico() {
    var caja = document.getElementById("grafico-dias");
    if (!caja) return;
    var max = 1;
    D.dias.forEach(function (d) { if (d.total > max) max = d.total; });
    var tope = document.getElementById("grafico-max");
    if (tope) tope.textContent = Math.round(max).toLocaleString("es");

    caja.innerHTML = "";
    D.dias.forEach(function (d) {
      var col = el("div", "columna");
      var barra = el("div", "barra" + (d.total === max ? " pico" : ""));
      barra.style.height = Math.max(2, Math.round((d.total / max) * 118)) + "px";
      barra.title = d.fecha + ": " + fmt(d.total);
      var dia = el("span", "dia", d.fecha);
      col.appendChild(barra);
      col.appendChild(dia);
      caja.appendChild(col);
    });
  }

  function pintarLista(id, filas, valor, meta) {
    var cont = document.getElementById(id);
    if (!cont) return;
    cont.innerHTML = "";
    if (!filas.length) {
      cont.appendChild(el("li", "vacio", "Sin datos en este período."));
      return;
    }
    var max = 1;
    filas.forEach(function (f) { if (valor(f) > max) max = valor(f); });
    filas.forEach(function (f) {
      var li = el("li");
      var bloque = el("div", "nombre");
      bloque.appendChild(el("b", null, f.producto || f.categoria));
      bloque.appendChild(el("span", "meta", meta(f)));
      var medidor = el("div", "medidor");
      var relleno = el("span");
      relleno.style.width = Math.max(4, Math.round((valor(f) / max) * 100)) + "%";
      medidor.appendChild(relleno);
      bloque.appendChild(medidor);
      li.appendChild(bloque);
      li.appendChild(el("span", "valor", fmt(valor(f))));
      cont.appendChild(li);
    });
  }

  /* ---------- Catálogo ---------- */
  var categoriaActiva = "Todos";

  function pintarChips() {
    var cont = document.getElementById("chips");
    if (!cont) return;
    cont.innerHTML = "";
    ["Todos"].concat(D.categorias).forEach(function (c) {
      var b = el("button", "chip", c);
      b.type = "button";
      b.setAttribute("aria-pressed", c === categoriaActiva ? "true" : "false");
      b.dataset.categoria = c;
      b.addEventListener("click", function () {
        categoriaActiva = c;
        pintarChips();
        pintarProductos();
      });
      cont.appendChild(b);
    });
  }

  function pintarProductos() {
    var cont = document.getElementById("productos");
    var aviso = document.getElementById("sin-resultados");
    var campo = document.getElementById("buscar");
    if (!cont) return;
    var q = (campo && campo.value ? campo.value : "").toLowerCase().trim();

    var lista = D.catalogo.filter(function (p) {
      var coincideCategoria = categoriaActiva === "Todos" || p.categoria === categoriaActiva;
      var coincideTexto = !q || p.nombre.toLowerCase().indexOf(q) >= 0;
      return coincideCategoria && coincideTexto;
    });

    cont.innerHTML = "";
    lista.forEach(function (p) {
      var card = el("article", "producto" + (p.stock <= 0 ? " agotado" : ""));
      card.appendChild(el("p", "nombre", p.nombre));
      card.appendChild(el("span", "categoria", p.categoria));
      card.appendChild(el("p", "precio", fmt(p.precio)));
      card.appendChild(el("p", "precio-transferencia", "Transferencia " + fmt(p.precioTransferencia)));
      card.appendChild(el("p", "existencias", p.stock > 0 ? plural(p.stock, p.unidad) + " en stock" : "Agotado"));
      cont.appendChild(card);
    });

    if (aviso) aviso.hidden = lista.length > 0;
  }

  /* ---------- Stock ---------- */
  function pintarStock() {
    var bajo = document.getElementById("stock-bajo");
    if (bajo) {
      bajo.innerHTML = "";
      if (!D.stockBajo.length) {
        bajo.appendChild(el("li", "vacio", "Ningún producto por debajo del mínimo."));
      } else {
        D.stockBajo.forEach(function (p) {
          var li = el("li");
          var bloque = el("div", "nombre");
          bloque.appendChild(el("b", null, p.nombre));
          bloque.appendChild(el("span", "meta", "Mínimo: " + plural(p.minimo, p.unidad)));
          li.appendChild(bloque);
          var etiqueta = el("span", "etiqueta-estado " + (p.stock <= 2 ? "estado-crit" : "estado-bajo"), plural(p.stock, p.unidad));
          li.appendChild(etiqueta);
          bajo.appendChild(li);
        });
      }
    }

    var agot = document.getElementById("agotados");
    if (agot) {
      agot.innerHTML = "";
      if (!D.agotados.length) {
        agot.appendChild(el("li", "vacio", "Sin agotados con venta previa."));
      } else {
        D.agotados.forEach(function (p) {
          var li = el("li");
          var bloque = el("div", "nombre");
          bloque.appendChild(el("b", null, p.nombre));
          bloque.appendChild(el("span", "meta", p.vendidos + " vendidos antes de agotarse"));
          li.appendChild(bloque);
          li.appendChild(el("span", "etiqueta-estado estado-crit", "0 en stock"));
          agot.appendChild(li);
        });
      }
    }

    var sinP = document.getElementById("sin-precio");
    if (sinP) {
      sinP.innerHTML = "";
      if (!D.sinPrecio.length) {
        sinP.appendChild(el("li", "vacio", "Todos los productos tienen precio de venta."));
      } else {
        D.sinPrecio.forEach(function (p) {
          var li = el("li");
          li.appendChild(el("div", "nombre", p.nombre));
          li.appendChild(el("span", "etiqueta-estado estado-bajo", "Sin precio"));
          sinP.appendChild(li);
        });
      }
    }
  }

  /* ---------- Ventas ---------- */
  function pintarVentas() {
    var cuerpo = document.getElementById("tabla-ventas");
    if (!cuerpo) return;
    cuerpo.innerHTML = "";
    if (!D.recientes.length) {
      var fila = document.createElement("tr");
      var celda = el("td", "vacio", "Todavía no hay ventas registradas.");
      celda.colSpan = 5;
      fila.appendChild(celda);
      cuerpo.appendChild(fila);
      return;
    }
    D.recientes.forEach(function (v) {
      var tr = document.createElement("tr");
      tr.appendChild(el("td", null, v.fecha));
      tr.appendChild(el("td", null, v.producto));
      var cant = el("td", "num", String(v.cantidad));
      var prec = el("td", "num", fmt(v.precio));
      var tot = el("td", "num");
      var fuerte = el("b", null, fmt(v.total));
      tot.appendChild(fuerte);
      tr.appendChild(cant);
      tr.appendChild(prec);
      tr.appendChild(tot);
      cuerpo.appendChild(tr);
    });
  }

  /* ---------- Pestañas ---------- */
  var pestanas = Array.prototype.slice.call(document.querySelectorAll(".pestana"));

  function activar(id, foco) {
    pestanas.forEach(function (b) {
      var activa = b.dataset.tab === id;
      b.setAttribute("aria-selected", activa ? "true" : "false");
      b.tabIndex = activa ? 0 : -1;
      var vista = document.getElementById(b.getAttribute("aria-controls"));
      if (vista) vista.hidden = !activa;
      if (activa && foco) b.focus();
    });
  }

  pestanas.forEach(function (b, i) {
    b.addEventListener("click", function () { activar(b.dataset.tab, false); });
    b.addEventListener("keydown", function (e) {
      var destino = null;
      if (e.key === "ArrowRight") destino = pestanas[(i + 1) % pestanas.length];
      if (e.key === "ArrowLeft") destino = pestanas[(i - 1 + pestanas.length) % pestanas.length];
      if (e.key === "Home") destino = pestanas[0];
      if (e.key === "End") destino = pestanas[pestanas.length - 1];
      if (destino) {
        e.preventDefault();
        activar(destino.dataset.tab, true);
      }
    });
  });

  /* ---------- Arranque ---------- */
  var campo = document.getElementById("buscar");
  if (campo) campo.addEventListener("input", pintarProductos);

  pintarGrafico();
  pintarLista("top-utilidad", D.topUtilidad, function (f) { return f.utilidad; }, function (f) {
    return plural(f.unidades, "unidad") + " vendidas";
  });
  pintarLista("por-categoria", D.porCategoria, function (f) { return f.ingresos; }, function (f) {
    return plural(f.unidades, "unidad") + " vendidas";
  });
  pintarChips();
  pintarProductos();
  pintarStock();
  pintarVentas();
})();