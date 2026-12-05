(function () {
  'use strict';

  const DEFAULT_CHANNELS = [
    { id: 'win-sports-co', name: 'Win Sports · Colombia', shortName: 'Win Sports', country: 'Colombia', category: 'Deportes', url: 'https://bufaloweb.com/bufalo56/tracks-v1a1/mono.ts.m3u8', logo: '', brandStyle: 'win', featured: true },
    { id: 'win-sports-plus-co', name: 'Win Sports Plus · Colombia', shortName: 'Win Sports+', country: 'Colombia', category: 'Deportes', url: 'https://bufaloweb.com/bufalo56/tracks-v1a1/mono.ts.m3u8', logo: '', brandStyle: 'winplus', featured: true },
    { id: 'win-sports-plus-opc-2', name: 'Win Sports Plus opc 2 · Colombia', shortName: 'Win Sports+ opc 2', country: 'Colombia', category: 'Deportes', url: 'https://bufaloweb.com/bufalo56/tracks-v1a1/mono.ts.m3u8', logo: '', brandStyle: 'winplus opc 2', featured: true },
    { id: 'ESPN', name: 'ESPN · Latinoamérica', shortName: 'ESPN', country: 'Colombia', category: 'Deportes', url: 'https://bufaloweb.com/bufalo3/tracks-v3a1/mono.ts.m3u8', logo: 'https://geo.edge.pontiscloud.com:9002/images/21/CH_LOGO/800/542/0/0/25899985073189.png', brandStyle: 'espn', featured: true },
    { id: 'ESPN-2', name: 'ESPN 2 · Latinoamérica', shortName: 'ESPN 2', country: 'Colombia', category: 'Deportes', url: 'https://bufaloweb.com/bufalo4/tracks-v3a1/mono.ts.m3u8', logo: 'https://geo.edge.pontiscloud.com:9002/images/84/CH_LOGO/800/542/0/0/32397574073429.png', brandStyle: 'espn 2', featured: true },
    { id: 'ESPN 3', name: 'ESPN 3', shortName: 'ESPN 3', country: 'Colombia', category: 'Deportes', url: 'https://s5.bufaloweb.com/bufalo5/tracks-v3a1/mono.ts.m3u8', logo: 'https://geo.edge.pontiscloud.com:9002/images/85/CH_LOGO/800/542/0/0/85904894074972.png', brandStyle: 'ESPN 3', featured: false },
    { id: 'ESPN 4', name: 'ESPN 4', shortName: 'ESPN 4', country: 'Colombia', category: 'Deportes', url: 'http://magmas.xyz:8000/live/AurelioC/9476234/151116.ts', logo: 'https://geo.edge.pontiscloud.com:9002/images/83/CH_LOGO/800/542/0/0/16514023071132.png', brandStyle: 'ESPN 4', featured: false },
    { id: 'ESPN 5', name: 'ESPN 5', shortName: 'ESPN 5', country: 'Colombia', category: 'Deportes', url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8', logo: 'https://github.com/teleclubxyz/teleclub/blob/main/espn5.png?raw=true', brandStyle: 'espn 5', featured: false },
    { id: 'ESPN 6', name: 'ESPN 6', shortName: 'ESPN 6', country: 'Colombia', category: 'Deportes', url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8', logo: 'https://github.com/teleclubxyz/teleclub/blob/main/espn6.png?raw=true', brandStyle: 'espn 6', featured: false },
    { id: 'ESPN 7', name: 'ESPN 7', shortName: 'ESPN 7', country: 'Colombia', category: 'Deportes', url: 'https://tv1.strm2234.xyz/Espn7/index.m3u8', logo: 'https://github.com/teleclubxyz/teleclub/blob/main/espn7.png?raw=true', brandStyle: 'espn 7', featured: false },
    { id: 'DSPORTS', name: 'DSPORTS', shortName: 'DSPORTS', country: 'Colombia', category: 'Deportes', url: 'https://s5.bufaloweb.com/bufalo9/tracks-v3a1/mono.ts.m3u8', logo: 'https://upload.wikimedia.org/wikipedia/commons/c/ca/DirecTV_Sports_Latin_America_%282018%29.png?utm_source=es.wikipedia.org&utm_campaign=index&utm_content=original', brandStyle: 'DSPORTS', featured: false }
  ];

  let indiceActual = 0;
  let toastTimeout = null;

  if (typeof videojs !== 'function') {
    console.error('Video.js no está cargado antes de player.js');
    return;
  }

  const player = videojs('my-video', {
    autoplay: 'muted',
    muted: true,
    fluid: true
  });

  function getOverlayElement() {
    let el = document.getElementById('channel-osd');
    if (!el) {
      el = document.createElement('div');
      el.id = 'channel-osd';
      el.style.cssText = [
        'position:fixed',
        'top:16px',
        'left:16px',
        'z-index:2147483647',
        'padding:8px 14px',
        'border-radius:8px',
        'background:rgba(0,0,0,0.75)',
        'color:#ffffff',
        'font-family:sans-serif',
        'font-size:14px',
        'font-weight:600',
        'pointer-events:none',
        'opacity:0',
        'transition:opacity 0.2s ease'
      ].join(';');

      const container = player.el ? player.el() : document.body;
      (container || document.body).appendChild(el);
    }
    return el;
  }

  function mostrarAvisoCanal(texto) {
    const el = getOverlayElement();
    el.textContent = texto;
    el.style.opacity = '1';

    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      el.style.opacity = '0';
    }, 2200);
  }

  function detectarTipoMime(url) {
    if (/\.m3u8(\?.*)?$/i.test(url)) {
      return 'application/x-mpegURL';
    }
    if (/\.mpd(\?.*)?$/i.test(url)) {
      return 'application/dash+xml';
    }
    return 'video/mp2t';
  }

  function cargarCanal(canal) {
    if (!canal || !canal.url) return;

    player.muted(true);
    player.src({
      src: canal.url,
      type: detectarTipoMime(canal.url)
    });

    player.ready(() => {
      const playPromise = player.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch((err) => {
          console.warn('Autoplay pendiente o bloqueado:', err);
        });
      }
    });

    const etiqueta = canal.shortName || canal.name || canal.id;
    mostrarAvisoCanal(`${indiceActual + 1}. ${etiqueta}`);
  }

  function estaEnPantallaCompleta() {
    return Boolean(
      document.fullscreenElement ||
      document.webkitFullscreenElement ||
      (typeof player.isFullscreen === 'function' && player.isFullscreen())
    );
  }

  function cambiarCanal(delta) {
    if (!DEFAULT_CHANNELS.length) return;
    indiceActual = (indiceActual + delta + DEFAULT_CHANNELS.length) % DEFAULT_CHANNELS.length;
    cargarCanal(DEFAULT_CHANNELS[indiceActual]);
  }

  document.addEventListener('keydown', (event) => {
    if (!estaEnPantallaCompleta()) return;

    if (event.key === 'ArrowRight' || event.key === 'ArrowUp') {
      event.preventDefault();
      cambiarCanal(1);
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') {
      event.preventDefault();
      cambiarCanal(-1);
    }
  });

  // Conectar botones o tarjetas con data-channel-id="..." o data-channel-index="..."
  document.querySelectorAll('[data-channel-id], [data-channel-index]').forEach((el) => {
    el.addEventListener('click', () => {
      if (el.dataset.channelId) {
        const foundIndex = DEFAULT_CHANNELS.findIndex((c) => c.id === el.dataset.channelId);
        if (foundIndex !== -1) {
          indiceActual = foundIndex;
          cargarCanal(DEFAULT_CHANNELS[indiceActual]);
        }
        return;
      }

      const idx = Number(el.dataset.channelIndex);
      if (!Number.isNaN(idx) && DEFAULT_CHANNELS[idx]) {
        indiceActual = idx;
        cargarCanal(DEFAULT_CHANNELS[indiceActual]);
      }
    });
  });

  // Cargar el primer canal al iniciar
  if (DEFAULT_CHANNELS.length) {
    cargarCanal(DEFAULT_CHANNELS[indiceActual]);
  }
})();
