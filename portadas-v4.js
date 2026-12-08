{const D=document;(function(){const vw=new Set(["manual-de-taller-volkswagen-phideon-2016-2023-pdf-en-espanol","manual-de-taller-volkswagen-sagitar-2018-2026-pdf-en-espanol","manual-de-taller-volkswagen-tayron-mk1-2018-2026-pdf-en-espanol","manual-de-taller-volkswagen-tiguan-allspace-2018-2024-pdf-en-espanol","manual-de-taller-volkswagen-passat-china-2019-2026-pdf-en-espanol","manual-de-taller-volkswagen-atlas-cross-sport-mk1-teramont-x-2019-2026-pdf-en-espanol","manual-de-taller-volkswagen-id4-2020-2026-pdf-en-espanol","manual-de-taller-volkswagen-polo-rusia-2020-2022-pdf-en-espanol","manual-de-taller-volkswagen-id5-2021-2026-pdf-en-espanol","manual-de-taller-volkswagen-id6-2021-2026-pdf-en-espanol","manual-de-taller-volkswagen-multivan-t7-2021-2026-pdf-en-espanol","manual-de-taller-volkswagen-passat-b9-2023-2026-pdf-en-espanol","manual-de-taller-volkswagen-id7-2023-2026-pdf-en-espanol","manual-de-taller-volkswagen-id7-tourer-2024-2026-pdf-en-espanol","manual-de-taller-volkswagen-tayron-mk2-tiguan-2024-2026-pdf-en-espanol","manual-de-taller-volkswagen-passat-pro-2024-2026-pdf-en-espanol","manual-de-taller-volkswagen-california-t7-2024-2026-pdf-en-espanol","manual-de-taller-volkswagen-transporter-t7-2024-2026-pdf-en-espanol","manual-de-taller-volkswagen-t-roc-mk2-2025-2026-pdf-en-espanol","manual-de-taller-volkswagen-atlas-mk2-teramont-pro-2025-2026-pdf-en-espanol","manual-de-taller-volkswagen-sagitar-l-jetta-a8-bora-a8-2025-2026-pdf-en-espanol","manual-de-taller-volkswagen-id-polo-2026-pdf-en-espanol","manual-de-taller-volkswagen-id-tiguan-2026-pdf-en-espanol"]);const slug=p=>(p||"").split("/").filter(Boolean).pop();const vwUrl="https://raw.githubusercontent.com/autodiagramascl-png/multimanuales-imagenes/main/volkswagen_correcta.jpg";const ff=new WeakMap();let mmFotos={};fetch('https://raw.githubusercontent.com/autodiagramascl-png/multimanuales-imagenes/main/imagenes.json',{cache:'no-store'}).then(r=>r.json()).then(j=>{mmFotos=j;T()}).catch(console.error);function datos(nombre){let tipo='DOCUMENTACIÓN TÉCNICA';const tipos=[[/diagramas?|esquemas?|wiring/i,'DIAGRAMAS ELÉCTRICOS'],[/despiece|partes|repuestos|parts/i,'MANUAL DE DESPIECE'],[/usuario|propietario|owner/i,'MANUAL DE USUARIO'],[/taller|reparaci[oó]n|workshop/i,'MANUAL DE TALLER'],[/servicio|service/i,'MANUAL DE SERVICIO']];for(const[re,t]of tipos){if(re.test(nombre)){tipo=t;break;}}let tt=nombre.replace(/^(?:manual(?:es)?\s+(?:de\s+)?(?:taller|usuario|servicio|despiece|reparaci[oó]n|propietario)|diagramas?\s+el[eé]ctricos?|esquemas?\s+el[eé]ctricos?|workshop\s+manual|service\s+manual)\s*/i,'').trim();let idioma='';const lang=tt.match(/\b(espa[nñ]ol|castellano|ingl[eé]s|franc[eé]s|portugu[eé]s|alem[aá]n|italiano)\b/i);if(lang){idioma=lang[0].toUpperCase();tt=tt.replace(lang[0],'').trim();}let anio='';const year=tt.match(/\(?\b(?:19|20)\d{2}\s*[-–—/]\s*(?:19|20)\d{2}\b\)?|\((?:19|20)\d{2}\)/);if(year){anio=year[0].replace(/[()]/g,'').replace(/\s*[-–—/]\s*/,' — ');tt=tt.replace(year[0],'').trim();}return{tipo,tt:tt||nombre,anio,idioma};}function texto(clase,valor){const el=D.createElement('div');el.className=clase;el.textContent=valor;return el;}function aplicar(picture,ficha){const host=picture.parentElement;if(!host)return;if(vw.has(slug(ficha?location.pathname:(host.closest("a[href]")||host.closest(".product-block")?.querySelector("a[href*=manual-de-taller-volkswagen-]"))?.pathname)))return;const img=picture.querySelector(ficha?'img.product-gallery__image--main':'img.product-block__image');if(!img)return;const m0=Array.from(host.children).find(el=>el.classList.contains('Qm'));function s0(){picture.classList.remove('Q9');host.classList.remove('Q7','Q0');}const h1=ficha?D.querySelector('h1'):null;const nombre=((h1&&h1.textContent)||img.alt||'').trim();const url=mmFotos[(ficha?location.pathname:(host.closest('a')||host.closest('.product-block')?.querySelector('a[href]'))?.pathname||'').split('/').filter(Boolean).pop()]||img.currentSrc||img.getAttribute('src');if(!nombre||!url)return;const cl=nombre+'|'+url;if(m0&&m0.dataset.cl===cl)return;if(ff.get(picture)===cl)return;if(m0)m0.remove();s0();const d=datos(nombre),pt=D.createElement('div');pt.className='Qm';pt.dataset.cl=cl;pt.hidden=true;pt.setAttribute('aria-hidden','true');pt.append(texto('qm',''));pt.append(texto('Qn','MULTIMANUALES'),texto('Qy',d.tipo),texto('Qh'+(d.tt.length>18?' qh':''),d.tt),texto('Qz',d.anio));let b=(d.tt.match(/^(mercedes[ -]benz|alfa romeo|land rover|range rover|aston martin|rolls royce|great wall|new holland|john deere|massey ferguson|case ih|\S+)/i)||[''])[0].toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ /g,'-'),l=texto('ml',b.toUpperCase()),i=D.createElement('img');i.alt=b;i.onload=()=>l.replaceChildren(i);i.src='https://cdn.jsdelivr.net/gh/filippofilip95/car-logos-dataset@master/logos/optimized/'+b+'.png';pt.append(l);const foto=texto('qa',''),nv=D.createElement('img');nv.alt='';nv.decoding='async';foto.append(nv);pt.append(foto,texto('Qi','EDICIÓN DIGITAL'+(d.idioma?' / '+d.idioma:'')),texto('qi','DESCARGA INMEDIATA'));nv.onload=()=>{if(!pt.isConnected)return;if(ficha)host.classList.add('Q0','Q7');else picture.classList.add('Q9');pt.hidden=false;};nv.onerror=()=>{if(!pt.isConnected)return;ff.set(picture,cl);pt.remove();s0();};host.append(pt);nv.src=url;}function generica(host,key){if(!host)return;const ph=host.matches('.theme-image-placeholder,.product-block__image-placeholder')?host:host.querySelector('.theme-image-placeholder,.product-block__image-placeholder');if(!ph||ph.classList.contains('mm-vw-fondo'))return;ph.classList.add('mm-vw-fondo');ph.setAttribute('role','img');ph.setAttribute('aria-label','Ilustración técnica genérica Volkswagen');}function Vw(){D.querySelectorAll('.product-block__canvas').forEach(c=>{const a=c.closest('a[href]')||c.closest('.product-block__gallery')?.querySelector('a[href]')||c.closest('.product-block')?.querySelector('a[href*=manual-de-taller-volkswagen-]');if(vw.has(slug(a?.pathname)))generica(c,slug(a?.pathname));});const k=slug(location.pathname);if(vw.has(k)){const p=D.querySelector('picture.product-gallery__picture');const h=p?.closest('.product-gallery')||D.querySelector('.product-gallery,.product-page__gallery')||p?.parentElement;if(h)generica(h,k);}}const st=D.createElement('style');st.textContent='.mm-vw-fondo{background:transparent url("'+vwUrl+'") center center / contain no-repeat!important}.mm-vw-fondo>*{visibility:hidden!important}.mm-vw-fondo:before,.mm-vw-fondo:after{visibility:hidden!important}';D.head.append(st);function T(){Vw();D.querySelectorAll('.product-block__canvas picture.product-block__picture').forEach(p=>aplicar(p,false));D.querySelectorAll('picture.product-gallery__picture').forEach(p=>aplicar(p,true));}function U(){let R=false;const V=()=>{if(R)return;R=true;requestAnimationFrame(()=>{R=false;T();});};T();new MutationObserver(V).observe(D.body,{childList:true,subtree:true,attributes:true,attributeFilter:['src','srcset','alt']});D.addEventListener('load',e=>{if(e.target.matches&&e.target.matches('img.product-block__image,img.product-gallery__image--main'))V();},true);}if(D.readyState=='loading')D.addEventListener('DOMContentLoaded',U);else U();})();} 


/* PORTADAS AUTOMÁTICAS SUBARU */
(function () {
  const D = document;
  const subaruUrl = "https://raw.githubusercontent.com/autodiagramascl-png/multimanuales-imagenes/main/subaru_portada.jpg";

  const esSubaru = ruta =>
    /manual-de-taller-subaru-/i.test(ruta || "");

  const st = D.createElement("style");
  st.textContent = `
    .mm-subaru-fondo {
      background: transparent url("${subaruUrl}")
      center center / contain no-repeat !important;
    }
    .mm-subaru-fondo > * {
      visibility: hidden !important;
    }
    .mm-subaru-fondo::before,
    .mm-subaru-fondo::after {
      visibility: hidden !important;
    }
  `;
  D.head.appendChild(st);

  function portada(host) {
    if (!host) return;

    const ph = host.matches(
      ".theme-image-placeholder,.product-block__image-placeholder"
    ) ? host : host.querySelector(
      ".theme-image-placeholder,.product-block__image-placeholder"
    );

    if (!ph || ph.classList.contains("mm-subaru-fondo")) return;

    ph.classList.add("mm-subaru-fondo");
    ph.setAttribute("role", "img");
    ph.setAttribute("aria-label", "Ilustración técnica Subaru");
  }

  function actualizar() {
    D.querySelectorAll(".product-block__canvas").forEach(c => {
      const a = c.closest("a[href]") ||
        c.closest(".product-block__gallery")?.querySelector("a[href]") ||
        c.closest(".product-block")?.querySelector("a[href*=manual-de-taller-subaru-]");

      if (esSubaru(a?.pathname)) portada(c);
    });

    if (esSubaru(location.pathname)) {
      const p = D.querySelector("picture.product-gallery__picture");
      const h = p?.closest(".product-gallery") ||
        D.querySelector(".product-gallery,.product-page__gallery") ||
        p?.parentElement;

      portada(h);
    }
  }

  function iniciar() {
    let pendiente = false;

    actualizar();

    new MutationObserver(() => {
      if (pendiente) return;
      pendiente = true;

      requestAnimationFrame(() => {
        pendiente = false;
        actualizar();
      });
    }).observe(D.body, {
      childList: true,
      subtree: true
    });
  }

  if (D.readyState === "loading") {
    D.addEventListener("DOMContentLoaded", iniciar);
  } else {
    iniciar();
  }
})();

/* PORTADAS AUTOMATICAS CHEVROLET */
(function () {
  const url = "https://raw.githubusercontent.com/autodiagramascl-png/multimanuales-imagenes/main/chevrolet_portada.png.png";

  const selector = ".theme-image-placeholder,.product-block__image-placeholder";

  const style = document.createElement("style");
  style.textContent = `
    .mm-chevrolet-fondo {
      background: transparent url("${url}") center center / contain no-repeat !important;
    }
    .mm-chevrolet-fondo > *,
    .mm-chevrolet-fondo::before,
    .mm-chevrolet-fondo::after {
      visibility: hidden !important;
    }
  `;
  document.head.appendChild(style);

  function portada(host) {
    if (!host) return;
    const ph = host.matches(selector)
      ? host : host.querySelector(selector);

    if (!ph || ph.classList.contains("mm-chevrolet-fondo")) return;

    ph.classList.add("mm-chevrolet-fondo");
    ph.setAttribute("role", "img");
    ph.setAttribute("aria-label", "Manual de Taller Chevrolet");
  }

  function actualizar() {
    document.querySelectorAll(".product-block__canvas").forEach(c => {
      const a = c.closest("a[href*='manual-de-taller-chevrolet-']") ||
        c.closest(".product-block")?.querySelector("a[href*='manual-de-taller-chevrolet-']");
      if (a) portada(c);
    });

    if (/manual-de-taller-chevrolet-/i.test(location.pathname)) {
      portada(document.querySelector(".product-gallery,.product-page__gallery"));
    }
  }

  function iniciar() {
    actualizar();
    let pendiente = false;
    new MutationObserver(() => {
      if (pendiente) return;
      pendiente = true;
      requestAnimationFrame(() => {
        pendiente = false;
        actualizar();
      });
    }).observe(document.body, {
      childList: true,
      subtree: true
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciar);
  } else {
    iniciar();
  }
})();
