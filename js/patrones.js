/**
 * patrones.js — Generación de patrones SVG para capas Leaflet
 *
 * Usamos SVG patterns embebidos en elementos <defs> de un SVG oculto
 * y los referenciamos como fillPattern en las opciones de cada capa.
 *
 * Técnica: inyectamos un <svg> con <defs> al DOM y usamos
 * `fill: url(#pattern-id)` en los paths de Leaflet mediante
 * una clase CSS aplicada en el pathOptions.className.
 */

(function () {
  'use strict';

  // SVG con patrones (solo los que siguen en uso)
  const svgPatterns = `
<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0"
     style="position:absolute;overflow:hidden;width:0;height:0;"
     aria-hidden="true">
  <defs>
  </defs>
</svg>`;

  // Inyectar al DOM cuando cargue
  document.addEventListener('DOMContentLoaded', function () {
    const div = document.createElement('div');
    div.innerHTML = svgPatterns;
    document.body.insertBefore(div.firstChild, document.body.firstChild);
  });

  // Exponer estilos de capa al módulo principal
  window.MapaPatrones = {

    /** Polígono sólido genérico */
    solido: function (color, fillOpacity, weight) {
      return {
        color: color,
        weight: weight || 1.5,
        fillColor: color,
        fillOpacity: fillOpacity !== undefined ? fillOpacity : 0.55
      };
    },

    /** ZEPA: relleno naranja sólido tenue */
    zepa: function () {
      return {
        color: '#E65100',
        weight: 1.5,
        fillColor: '#FF8C00',
        fillOpacity: 0.42
      };
    },

    /** Parque Nacional (solo feature PN): rojo cedro sólido tenue */
    parqueNacional: function () {
      return {
        color: '#8B2E2B',
        weight: 1.5,
        fillColor: '#B0413E',
        fillOpacity: 0.42,
        fillRule: 'nonzero'
      };
    },

    /** Zona Periférica de Protección (ZPP): relleno rojo pálido tenue + contorno fino */
    zonaPerifericaProteccion: function () {
      return {
        color: '#C97A7A',
        weight: 1,
        fillColor: '#F0B0B0',
        fillOpacity: 0.30,
        fillRule: 'nonzero'
      };
    },

    /** Parques Regionales: relleno sólido tenue con contorno, 3 colores */
    parqueRegional: function (nombreParque) {
      var paleta = {
        'Parque Regional Cuenca Alta del Manzanares': { fill: '#2e7d32', border: '#1b5e20' },
        'Parque Regional del Curso Medio del Río Guadarrama y su Entorno':  { fill: '#00695c', border: '#004d40' },
        'Parque Regional del Sureste':                 { fill: '#558b2f', border: '#33691e' }
      };
      var col = paleta[nombreParque] || { fill: '#388e3c', border: '#1b5e20' };
      return {
        color: col.border,
        weight: 2,
        fillColor: col.fill,
        fillOpacity: 0.35
      };
    },

    /** Zonas de Alto Riesgo (INFOMA): rojo con trama tenue */
    zonaAltoRiesgo: function () {
      return {
        color: '#B71C1C',
        weight: 1.2,
        fillColor: '#E53935',
        fillOpacity: 0.25
      };
    },

    /** Otros ENP de la CAM: morado con contorno marcado */
    otrosEnp: function () {
      return {
        color: '#4A148C',
        weight: 2,
        fillColor: '#8E24AA',
        fillOpacity: 0.45
      };
    },

    /** Reservas de la Biosfera: contorno discontinuo marrón, relleno muy tenue */
    reservaBiosfera: function () {
      return {
        color: '#6D4C41',
        weight: 2.5,
        dashArray: '10, 6',
        fillColor: '#A1887F',
        fillOpacity: 0.12
      };
    },

    /** Embalses: azul sólido */
    embalse: function () {
      return {
        color: '#1a6fad',
        weight: 1.5,
        fillColor: '#1a6fad',
        fillOpacity: 0.6
      };
    },

    /** Humedales: turquesa sólido */
    humedal: function () {
      return {
        color: '#00838f',
        weight: 1.2,
        fillColor: '#00bcd4',
        fillOpacity: 0.5
      };
    },

    /** Comarcas forestales: línea negra gruesa, sin relleno */
    comarcaForestal: function () {
      return {
        color: '#212121',
        weight: 3,
        fillColor: 'none',
        fillOpacity: 0
      };
    },

    /** Límites municipales: trazo gris dashed */
    municipio: function () {
      return {
        color: '#888888',
        weight: 1,
        dashArray: '5, 5',
        fillColor: 'none',
        fillOpacity: 0
      };
    },

    /** ZEC/LIC: verde sólido */
    zecLic: function () {
      return {
        color: '#388e3c',
        weight: 1.5,
        fillColor: '#4caf50',
        fillOpacity: 0.55
      };
    },

    /** Ríos: línea azul */
    rio: function () {
      return {
        color: '#1565c0',
        weight: 2,
        fillOpacity: 0
      };
    },

    /** Arroyos: línea azul más fina y clara que los ríos */
    arroyo: function () {
      return {
        color: '#4a90d9',
        weight: 1,
        fillOpacity: 0
      };
    },

    /** Vías pecuarias: ejes de la RGVP (MITECO), grosor y tono según el tipo */
    ESTILOS_VIA_PECUARIA: {
      'Cañada':                    { color: '#7a3e12', weight: 4 },
      'Cordel':                    { color: '#a0522d', weight: 3 },
      'Vereda':                    { color: '#c07a3a', weight: 2 },
      'Colada':                    { color: '#d9a066', weight: 1.5 },
      'Descansadero / abrevadero': { color: '#8a6d3b', weight: 2, dashArray: '2,4' },
      'Otra vía':                  { color: '#999999', weight: 1.5, dashArray: '5,4' }
    },
    viaPecuaria: function (tipo) {
      var e = this.ESTILOS_VIA_PECUARIA[tipo] || this.ESTILOS_VIA_PECUARIA['Otra vía'];
      return { color: e.color, weight: e.weight, dashArray: e.dashArray || null,
               opacity: 0.9, lineCap: 'round', lineJoin: 'round' };
    },

    /** Superficie legal de las vías pecuarias (IDEM, Comunidad de Madrid) */
    viaPecuariaSuperficie: function () {
      return {
        color: '#8d5a2b',
        weight: 0.5,
        opacity: 0.5,
        fillColor: '#a0522d',
        fillOpacity: 0.25
      };
    },

    /** Cañadas reales: un color por cañada, como la figura
     *  "Unidades fisiográficas y cañadas reales de la Comunidad de Madrid"
     *  (De Andrés y Villalvilla, 2017). Clave = número de la cañada. */
    COLORES_CANADA: {
      1: '#ec7a1c', // Leonesa Oriental (y su ramal)
      2: '#1f2f8f', // Segoviana
      3: '#8e2f6b', // Galiana
      4: '#2aa7df'  // Soriana Oriental
    },
    canadaReal: function (numero, estado) {
      // Galiana: tramo urbano en desuso -> discontinuo largo;
      // tramo sur clasificado pero sin uso ganadero -> discontinuo corto.
      var dash = estado === 'desuso' ? '10,8' : (estado === 'sin_uso' ? '3,7' : null);
      return {
        dashArray: dash,
        color: this.COLORES_CANADA[numero] || '#555',
        weight: 4,
        opacity: 0.95,
        fillColor: this.COLORES_CANADA[numero] || '#555',
        fillOpacity: 0.9,
        lineCap: 'round',
        lineJoin: 'round'
      };
    }
  };

})();
