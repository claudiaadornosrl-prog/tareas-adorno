// ═══════════════════════════════════════════════════════════════════════
//  Tareas · manual.js — Manual de uso (overlay 📖, autoinyectable)
//  🚨 REGLA (JP, 28-dic-2026): cada vez que se agrega o cambia una función del módulo,
//  actualizar la sección correspondiente acá (y bump del ?v= en _generar.py → MANUAL_V). Clodi responde con este texto.
// ═══════════════════════════════════════════════════════════════════════

function _mEsc(s) {
  return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function _manualSecciones() {
  return [
    { icon: "☑", titulo: "Qué es Tareas", desc: "El lugar donde quedan anotados los pendientes de todos: qué hay que hacer, quién lo hace y para cuándo.",
      pasos: ["Una tarea puede ser para una persona o para todo un local. Si es de un local, la hace cualquiera de ese local y queda anotado quién fue.", "Las pestañas son: Mis tareas, Equipo, Se repiten y Hechas. En el celular están adentro del botón ☰."] },
    { icon: "🙋", titulo: "Mis tareas", desc: "Lo que te toca a vos y lo de tu local, ordenado por fecha.", tab: "Mis tareas",
      pasos: ["Arriba aparece «Para revisar»: lo que pediste y ya terminaron. Después vienen Atrasadas, Hoy, Próximos 7 días, Más adelante y Sin fecha.", "Tocá el círculo de la izquierda para marcarla terminada. Tocá el renglón para abrirla y ver el detalle.", "El número al lado del nombre de la pestaña cuenta lo atrasado, lo de hoy y lo que tenés para revisar.", "En la computadora del local la pestaña se llama «Del local». Cada vez que alguien hace algo ahí, el sistema le pregunta quién es (con la cara o el PIN)."] },
    { icon: "➕", titulo: "Cargar una tarea", desc: "Con el botón redondo + de abajo a la derecha.", tab: "Mis tareas",
      pasos: ["Escribí qué hay que hacer y, si hace falta, el detalle.", "Elegí para quién es: para vos, para todo un local o para una persona. Dirección, Marisa y Analía pueden cargarle a cualquiera; las encargadas, a la gente de su local. Las demás cargan tareas propias.", "Poné la fecha, o usá Hoy, Mañana o En una semana. Puede quedar sin fecha.", "Urgente la pone primera en la lista, con una marca roja.", "Con «La reviso cuando la terminen», la tarea no se cierra hasta que vos la apruebes.", "Si la persona todavía no tiene usuario del sistema, aparece un aviso: no la va a ver."] },
    { icon: "🔍", titulo: "Abrir una tarea: fotos y comentarios", desc: "Tocando el renglón se abre la ficha.",
      pasos: ["Agregar: sube fotos o PDF de hasta 10 MB. En el celular se puede sacar la foto en el momento. Las fotos se achican solas.", "Abajo se escriben los comentarios. También queda anotado quién hizo cada cosa y cuándo.", "El lápiz cambia la tarea y el tacho la borra. Los ve quien la cargó y Dirección.", "Si se marcó terminada por error, «Volver a abrir» la deja pendiente de nuevo."] },
    { icon: "👀", titulo: "Revisar lo que terminaron", desc: "Para las tareas cargadas con «La reviso cuando la terminen».", tab: "Mis tareas",
      pasos: ["Cuando la persona la termina, a vos te aparece en «Para revisar» y te llega el aviso.", "Aprobar la cierra. Devolver la manda de nuevo a pendiente: hay que escribir qué falta, y la persona lo lee en la ficha."] },
    { icon: "👥", titulo: "Equipo", desc: "Todo lo pendiente que podés ver, agrupado por persona o por local.", tab: "Equipo",
      pasos: ["Dirección, Marisa y Analía ven lo de todos los que les corresponden; cada encargada ve lo de su local. Si no aparece la pestaña, es porque solo ves lo tuyo.", "Arriba se filtra por persona y se busca por texto."] },
    { icon: "🔁", titulo: "Tareas que se repiten", desc: "Se cargan una vez y aparecen solas los días que tocan.", tab: "Se repiten",
      pasos: ["Con el + elegís todos los días, algunos días de la semana o una vez por mes. «Último día del mes» funciona también en los meses más cortos.", "La tarea aparece a la mañana del día que toca.", "Si llega la siguiente y la anterior no se hizo, la anterior queda como «No se hizo» en Hechas. Así no se acumulan.", "El lápiz la cambia y la pausa la frena sin borrarla. Debajo de cada una dice cuántas veces se hizo en los últimos 30 días."] },
    { icon: "💬", titulo: "Las tareas de WhatsApp", desc: "Las que se anotan en una charla de WhatsApp, en Clientes, también aparecen acá.", tab: "Mis tareas",
      pasos: ["Es la misma tarea: si la tildás acá queda terminada en la charla, y al revés.", "Se cargan y se cambian desde la charla, en Clientes. El botón «Abrir WhatsApp en Clientes» lleva a esa pestaña.", "Las ven Dirección, las encargadas, la oficina y la computadora del local. Cada uno ve las de las líneas que le corresponden."] },
    { icon: "✅", titulo: "Hechas", desc: "Lo que se terminó, con quién y cuándo.", tab: "Hechas",
      pasos: ["Arriba se elige el período: última semana, 30 días, 3 meses o un año.", "En Resultado dice Hecha, Aprobada, Hecha tarde o No se hizo.", "Tocando un renglón se abre la ficha con las fotos y los comentarios."] },
    { icon: "🔔", titulo: "Avisos al celular", desc: "El botón de la campana, arriba a la derecha, los prende o los apaga en ese equipo.",
      pasos: ["Avisa cuando te cargan una tarea, cuando te la devuelven, cuando hay algo para revisar y cuando comentan.", "A la mañana llega un solo aviso con lo de hoy y lo atrasado.", "Las tareas de un local avisan a la encargada y a la computadora del local.", "En el iPhone primero hay que instalar la app: Compartir → Agregar a pantalla de inicio, y prender los avisos desde ahí."] },
    { icon: "📊", titulo: "Tablas tipo Excel", desc: "Todas las tablas del módulo funcionan igual que en Excel.",
      pasos: ["Títulos fijos: al bajar por una tabla larga, la fila de títulos queda siempre arriba, así se sabe qué es cada columna.", "Renglones alternados: las filas se pintan una sí y una no para leerlas más fácil. La fila que está bajo el mouse se resalta.", "Ordenar: tocar el título de una columna ordena de menor a mayor; tocarlo de nuevo, de mayor a menor; una tercera vez, vuelve al orden original. Las fechas se ordenan como fechas y los importes como números.", "Filtrar: el embudito al lado de cada título abre un menú para buscar dentro de esa columna, elegir qué valores mostrar (como los filtros de Excel) o poner un «desde/hasta» en fechas e importes. Arriba de la tabla aparece «Mostrando X de Y» con el botón «Quitar filtros». Si la columna tiene más de 300 valores distintos, la lista muestra los primeros 300, pero el buscador del menú busca en todos: escribiendo parte del valor aparece aunque no estuviera entre los primeros.", "Ocultar columnas: en el mismo menú, «Ocultar columna». Para volver a verlas: «Mostrar» en la barrita de arriba de la tabla, o «Columnas» en el menú de cualquier título. Las columnas ocultas se recuerdan en esa computadora.", "Agrandar o achicar columnas: arrastrar el borde derecho del título. Doble clic en ese borde (o «Anchos automáticos» en el menú) vuelve al ancho normal. Los anchos también se recuerdan en esa computadora.", "Los filtros y el orden duran mientras la página esté abierta; al recargarla, la tabla vuelve a mostrarse completa."] },
    { icon: "✨", titulo: "Pedirle a Clodi", desc: "Clodi puede dejarte una tarea preparada.",
      pasos: ["Por ejemplo: «cargale a Soraya para el viernes que revise la vidriera».", "Te muestra la ventana completa y se guarda recién cuando tocás Enviar.", "No carga tareas que se repiten, y no termina, aprueba ni borra: eso se hace en la pantalla."] },
  ];
}

function abrirManual() {
  if (document.getElementById('manual-overlay')) return;
  const items = _manualSecciones();
  const ov = document.createElement('div');
  ov.id = 'manual-overlay';
  ov.innerHTML = `
    <div class="m-box">
      <div class="m-head">
        <span style="font-size:22px;">📖</span>
        <div style="flex:1;">
          <div style="font-weight:700;font-size:16px;">Manual · Tareas</div>
          <div style="font-size:12px;opacity:.85;">Guía rápida de cada herramienta del módulo</div>
        </div>
        <button class="m-close" onclick="cerrarManual()">✕</button>
      </div>
      ${items.map((s, i) => `
        <div class="m-sec">
          <div class="m-tit">${s.icon} ${i + 1}. ${_mEsc(s.titulo)}</div>
          <div class="m-desc">${_mEsc(s.desc)}</div>
          <ul class="m-pasos">${s.pasos.map(p => `<li>${_mEsc(p)}</li>`).join('')}</ul>
        </div>`).join('')}
      <div class="m-foot">💡 Este manual se actualiza junto con el sistema. ¿Falta algo o no funciona? Avisale a JP.</div>
    </div>`;
  document.body.appendChild(ov);
  _manualLupa(ov);
  document.body.style.overflow = 'hidden';
}

function cerrarManual() {
  const ov = document.getElementById('manual-overlay');
  if (ov) ov.remove();
  document.body.style.overflow = '';
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') cerrarManual(); });

(function _manualInit() {
  const css = document.createElement('style');
  css.textContent = `
    #manual-overlay{position:fixed;inset:0;background:rgba(15,23,42,.55);z-index:9999;display:flex;align-items:flex-start;justify-content:center;padding:20px 12px;overflow-y:auto;-webkit-overflow-scrolling:touch;}
    #manual-overlay .m-box{background:#f8fafc;border-radius:14px;max-width:760px;width:100%;padding-bottom:6px;box-shadow:0 20px 60px rgba(0,0,0,.3);}
    #manual-overlay .m-head{position:sticky;top:0;background:#34557A;color:#fff;padding:14px 18px;border-radius:14px 14px 0 0;display:flex;align-items:center;gap:10px;z-index:1;}
    #manual-overlay .m-close{background:rgba(255,255,255,.18);border:none;color:#fff;font-size:16px;border-radius:8px;padding:6px 11px;cursor:pointer;}
    #manual-overlay .m-sec{background:#fff;border:1px solid #e2e8f0;border-left:4px solid #34557A;border-radius:10px;margin:14px 14px 0;padding:14px 18px;}
    #manual-overlay .m-tit{font-weight:700;font-size:15px;margin-bottom:4px;color:#243d5a;}
    #manual-overlay .m-desc{font-size:13px;color:#475569;margin-bottom:8px;}
    #manual-overlay .m-pasos{margin:0 0 2px 18px;padding:0;font-size:13px;line-height:1.65;color:#334155;}
    #manual-overlay .m-pasos li{margin-bottom:4px;}
    #manual-overlay .m-foot{margin:16px 14px 12px;background:#e3ecf5;border-left:4px solid #34557A;border-radius:8px;padding:11px 14px;font-size:12.5px;color:#243d5a;}`;
  document.head.appendChild(css);

  const nav = document.querySelector('nav.tabs');
  if (nav) {
    const b = document.createElement('button');
    b.innerHTML = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg><span class="lb">Manual</span>'; b.title = 'Manual';
    b.onclick = () => abrirManual();
    nav.appendChild(b);
  }
})();

// ── 🔍 Lupa del manual: busca por palabra, sin tildes ni mayúsculas (mismo bloque en todos los módulos).
function _mLupaNorm(s){ return String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); }
function _mLupaMarcar(el, q){
  const nodos = [], w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  while (w.nextNode()) nodos.push(w.currentNode);
  nodos.forEach(n => {
    const t = n.nodeValue; let norm = '', mapa = [];
    for (let i = 0; i < t.length; i++){ const c = _mLupaNorm(t[i]); for (let k = 0; k < c.length; k++){ norm += c[k]; mapa.push(i); } }
    let desde = 0, pos, frag = null, ult = 0;
    while (q && (pos = norm.indexOf(q, desde)) >= 0){
      frag = frag || document.createDocumentFragment();
      const a = mapa[pos], b = mapa[pos + q.length - 1] + 1;
      if (a > ult) frag.appendChild(document.createTextNode(t.slice(ult, a)));
      const m = document.createElement('mark'); m.textContent = t.slice(a, b);
      m.style.cssText = 'background:#fde047;color:inherit;padding:0 1px;border-radius:3px'; frag.appendChild(m);
      ult = b; desde = pos + q.length;
    }
    if (frag){ if (ult < t.length) frag.appendChild(document.createTextNode(t.slice(ult))); n.parentNode.replaceChild(frag, n); }
  });
}
function _mLupaFiltrar(cont, selSec, texto, info){
  if (!cont) return;
  const q = _mLupaNorm(String(texto || '').trim());
  let vistas = 0;
  cont.querySelectorAll(selSec).forEach(sec => {
    if (sec.dataset.mOrig == null) sec.dataset.mOrig = sec.innerHTML; else sec.innerHTML = sec.dataset.mOrig;
    if (!q){ sec.style.display = ''; return; }
    const lis = [...sec.querySelectorAll('li')];
    const enLis = lis.filter(li => _mLupaNorm(li.textContent).includes(q));
    const hay = _mLupaNorm(sec.textContent).includes(q);
    sec.style.display = hay ? '' : 'none';
    if (!hay) return;
    vistas++;
    if (enLis.length) lis.forEach(li => { if (!enLis.includes(li)) li.style.display = 'none'; });
    _mLupaMarcar(sec, q);
  });
  if (info) info.textContent = !q ? '' : vistas ? `${vistas} ${vistas === 1 ? 'sección' : 'secciones'} con «${String(texto).trim()}»` : `No encontré «${String(texto).trim()}» en el manual.`;
  const primera = q && cont.querySelector('mark');
  if (primera) primera.scrollIntoView({block: 'center', behavior: 'smooth'});
}
function _manualLupa(ov){
  const head = ov && ov.querySelector('.m-head'); if (!head) return;
  head.style.flexWrap = 'wrap';
  const box = document.createElement('div');
  box.style.cssText = 'flex-basis:100%;display:flex;gap:8px;align-items:center;margin-top:8px';
  box.innerHTML = '<input type="search" placeholder="🔍 Buscar en el manual (por ej.: revisar, repetir, foto)…" '
    + 'style="flex:1;min-width:0;padding:8px 11px;border-radius:9px;border:none;font-size:14px;color:#0f172a;font-family:inherit">'
    + '<span class="m-lupa-info" style="font-size:12px;opacity:.9;white-space:nowrap"></span>';
  head.appendChild(box);
  const inp = box.querySelector('input'), info = box.querySelector('.m-lupa-info');
  let t = null;
  inp.addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => _mLupaFiltrar(ov, '.m-sec', inp.value, info), 250); });
  inp.addEventListener('keydown', e => { if (e.key === 'Escape' && inp.value){ e.stopPropagation(); inp.value = ''; _mLupaFiltrar(ov, '.m-sec', '', info); } });
  setTimeout(() => inp.focus(), 50);
}
