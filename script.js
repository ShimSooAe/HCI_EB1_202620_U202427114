// Navegación entre los 3 segmentos

document.querySelectorAll('.nav-btn').forEach((btn) => {

 btn.addEventListener('click', () => {

  const targetId = btn.getAttribute('data-target');

  document.querySelectorAll('.nav-btn').forEach((b) => {

   b.classList.remove('active');

   b.setAttribute('aria-pressed', 'false');

  });

  btn.classList.add('active');

  btn.setAttribute('aria-pressed', 'true');

  document.querySelectorAll('.segment-view').forEach((v) => {

   const match = v.id === targetId;

   v.hidden = !match;

   v.classList.toggle('active', match);

  });

 });

});



let toastTimer;

function mostrarToast(mensaje) {

 const toast = document.getElementById('toast');

 toast.textContent = mensaje;

 toast.classList.add('show');

 clearTimeout(toastTimer);

 toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);

}



// Controles globales de accesibilidad (A+ y Alto Contraste)

document.querySelectorAll('.btn-toggle-font').forEach((btn) => {

 btn.addEventListener('click', () => {

  const active = document.body.classList.toggle('large-text');

  document.querySelectorAll('.btn-toggle-font').forEach((b) => b.setAttribute('aria-pressed', String(active)));

  mostrarToast(active ? 'Texto ampliado activado (A+).' : 'Tamaño de texto estándar restaurado.');

 });

});



document.querySelectorAll('.btn-toggle-contrast').forEach((btn) => {

 btn.addEventListener('click', () => {

  const active = document.body.classList.toggle('high-contrast');

  document.querySelectorAll('.btn-toggle-contrast').forEach((b) => b.setAttribute('aria-pressed', String(active)));

  mostrarToast(active ? 'Modo alto contraste activado.' : 'Modo alto contraste desactivado.');

 });

});



// ================= PANTALLA 1: TIEMPO LIMITADO =================

const btnContactosDrop = document.getElementById('btn-contactos-drop');

const dropdownContactos = document.getElementById('dropdown-contactos');



btnContactosDrop.addEventListener('click', () => {

 const isHidden = dropdownContactos.hidden;

 dropdownContactos.hidden = !isHidden;

 btnContactosDrop.setAttribute('aria-expanded', String(isHidden));

});



document.querySelectorAll('.dropdown-item').forEach((item) => {

 item.addEventListener('click', () => {

  document.getElementById('s1-cliente').value = item.getAttribute('data-client');

  document.getElementById('s1-monto').value = item.getAttribute('data-monto');

  dropdownContactos.hidden = true;

  btnContactosDrop.setAttribute('aria-expanded', 'false');

  document.getElementById('s1-error-box').hidden = true;

  mostrarToast(`Contacto rápido cargado: ${item.getAttribute('data-client')}`);

 });

});



document.querySelectorAll('.quick-panel-btn').forEach((btn) => {

 btn.addEventListener('click', () => {

  const target = document.getElementById(btn.getAttribute('data-panel'));

  const opening = target.hidden;

  document.querySelectorAll('.mini-drawer').forEach((d) => (d.hidden = true));

  document.querySelectorAll('.quick-panel-btn').forEach((b) => b.setAttribute('aria-expanded', 'false'));

  target.hidden = !opening;

  btn.setAttribute('aria-expanded', String(opening));

 });

});



document.querySelectorAll('[data-filter-s1]').forEach((pill) => {

 pill.addEventListener('click', () => {

  const cat = pill.getAttribute('data-filter-s1');

  document.querySelectorAll('[data-filter-s1]').forEach((p) => p.classList.remove('active'));

  pill.classList.add('active');

  document.getElementById('s1-filter-label').textContent = pill.textContent;

  document.querySelectorAll('#s1-items-list li').forEach((li) => {

   li.hidden = cat !== 'todos' && li.getAttribute('data-cat') !== cat;

  });

 });

});



const s1Cliente = document.getElementById('s1-cliente');

const s1Monto = document.getElementById('s1-monto');

const s1ErrorBox = document.getElementById('s1-error-box');

const btnEnviarS1 = document.getElementById('btn-enviar-cotizacion');

let ultimoEstadoS1 = { cliente: 'Ferretería El Sol', monto: '1450' };



btnEnviarS1.addEventListener('click', () => {

 const cliente = s1Cliente.value.trim();

 const monto = Number(s1Monto.value);

 if (!cliente || isNaN(monto) || monto <= 0) {

  s1ErrorBox.hidden = false;

  mostrarToast('Revisa los campos obligatorios antes de enviar.');

  return;

 }

 s1ErrorBox.hidden = true;

 ultimoEstadoS1 = { cliente, monto: String(monto) };

 btnEnviarS1.disabled = true;

 btnEnviarS1.className = 'btn-disabled';

 btnEnviarS1.textContent = '⏳ Enviando...';



 setTimeout(() => {

  document.getElementById('tl-step-2').classList.add('done');

  document.getElementById('tl-step-3').classList.add('done');

  btnEnviarS1.textContent = '✅ Cotización enviada';

  mostrarToast(`Cotización enviada a ${cliente} por S/ ${monto}.`);

  setTimeout(() => {

   btnEnviarS1.disabled = false;

   btnEnviarS1.className = 'btn-accent';

   btnEnviarS1.textContent = '✅ Enviar cotización';

  }, 1800);

 }, 600);

});



document.getElementById('s1-recuperar').addEventListener('click', () => {

 s1Cliente.value = ultimoEstadoS1.cliente;

 s1Monto.value = ultimoEstadoS1.monto;

 s1ErrorBox.hidden = true;

 mostrarToast('Datos sugeridos restaurados.');

});



document.getElementById('btn-cancelar-cotizacion').addEventListener('click', () => {

 document.getElementById('tl-step-2').classList.remove('done');

 document.getElementById('tl-step-3').classList.remove('done');

 mostrarToast('Cotización cancelada y revertida a borrador.');

});



document.getElementById('btn-retroceder-s1').addEventListener('click', () => {

 s1Cliente.value = ultimoEstadoS1.cliente;

 s1Monto.value = ultimoEstadoS1.monto;

 mostrarToast('Se restauró el paso anterior.');

});



document.getElementById('btn-limpiar-s1').addEventListener('click', () => {

 s1Cliente.value = '';

 s1Monto.value = '';

 mostrarToast('Edición cancelada. Campos vaciados.');

});



function actualizarIAS1() {

 const checks = document.querySelectorAll('.s1-ai-check:checked');

 document.getElementById('s1-ai-summary').innerHTML =

  `Control del usuario activo: <strong>${checks.length} sugerencia(s) seleccionada(s)</strong> listas para aplicar al enviar.`;

}

document.querySelectorAll('.s1-ai-check').forEach((c) => c.addEventListener('change', actualizarIAS1));



document.getElementById('btn-aplicar-ia-s1').addEventListener('click', () => {

 const count = document.querySelectorAll('.s1-ai-check:checked').length;

 document.getElementById('tl-step-2').classList.add('done');

 mostrarToast(`Se aplicaron ${count} recomendación(es) de IA bajo tu control.`);

});



// ================= PANTALLA 2: DISCAPACIDAD / ACCESIBILIDAD =================

let pasoS2 = 1;

const textosSimplesS2 = {

 1: 'Paso 1 de 3: Elige si prefieres escuchar las instrucciones o escribir los datos guiados. No hay límite de tiempo.',

 2: 'Paso 2 de 3: Escribe el nombre de tu cliente y elige en qué etapa está la venta. Usa los botones "?" si alguna palabra no es clara.',

 3: 'Paso 3 de 3: Todo está listo. Revisa el nombre y presiona avanzar para confirmar y guardar tu cotización.'

};



function renderPasoS2() {

 [1, 2, 3].forEach((n) => {

  const el = document.getElementById(`s2-step-${n}`);

  el.classList.toggle('done', n <= pasoS2);

 });

 document.getElementById('s2-voice-text').innerHTML = `<strong>(Simulación IA):</strong> ${textosSimplesS2[pasoS2]}`;

}



document.getElementById('btn-s2-siguiente').addEventListener('click', () => {

 if (pasoS2 < 3) {

  pasoS2 += 1;

  renderPasoS2();

  mostrarToast(`Paso ${pasoS2} de 3 completado con éxito.`);

 } else {

  mostrarToast('✅ Cotización guiada confirmada correctamente.');

 }

});



document.getElementById('btn-s2-anterior').addEventListener('click', () => {

 if (pasoS2 > 1) {

  pasoS2 -= 1;

  renderPasoS2();

  mostrarToast(`Regresaste al paso ${pasoS2}.`);

 }

});



document.querySelectorAll('.help-btn').forEach((btn) => {

 btn.addEventListener('click', () => {

  const texto = btn.getAttribute('data-help');

  document.getElementById('s2-help-output').innerHTML = `💡 <strong>Explicación simple:</strong> ${texto}`;

  mostrarToast('Explicación simple mostrada.');

 });

});



document.getElementById('btn-modo-escuchar').addEventListener('click', () => {

 leerEnVozAlta(textosSimplesS2[pasoS2]);

 mostrarToast('🔊 Reproduciendo guía de voz paso a paso.');

});



document.getElementById('btn-modo-guiado').addEventListener('click', () => {

 document.getElementById('s2-prospecto').focus();

 mostrarToast('📝 Modo guiado activo: completa el campo resaltado.');

});



document.getElementById('btn-generar-simple').addEventListener('click', () => {

 const cliente = document.getElementById('s2-prospecto').value.trim() || 'tu cliente';

 const estado = document.getElementById('s2-pipeline').value;

 document.getElementById('s2-voice-text').innerHTML =

  `<strong>(Simulación IA — Resumen simple):</strong> Vas a enviar una propuesta a <strong>${cliente}</strong> en estado <strong>${estado}</strong>. Presiona "Avanzar" cuando estés listo.`;

 mostrarToast('Información simple generada por IA.');

});



document.getElementById('btn-leer-voz').addEventListener('click', () => {

 const txt = document.getElementById('s2-voice-text').textContent;

 leerEnVozAlta(txt);

 mostrarToast('🔊 Leyendo explicación en voz alta (Simulación IA).');

});



function leerEnVozAlta(texto) {

 if ('speechSynthesis' in window) {

  window.speechSynthesis.cancel();

  const utter = new SpeechSynthesisUtterance(texto);

  utter.lang = 'es-ES';

  window.speechSynthesis.speak(utter);

 }

}



document.querySelectorAll('[data-filter-s2]').forEach((pill) => {

 pill.addEventListener('click', () => {

  const mode = pill.getAttribute('data-filter-s2');

  document.querySelectorAll('[data-filter-s2]').forEach((p) => p.classList.remove('active'));

  pill.classList.add('active');

  const form = document.querySelector('.guided-form');

  const help = document.getElementById('s2-help-output');

  form.hidden = mode === 'glosario';

  help.hidden = false;

  mostrarToast(`Vista filtrada: ${pill.textContent}`);

 });

});



// ================= PANTALLA 3: ANÁLISIS DETALLADO =================

document.querySelectorAll('[data-filter-s3]').forEach((pill) => {

 pill.addEventListener('click', () => {

  const f = pill.getAttribute('data-filter-s3');

  document.querySelectorAll('[data-filter-s3]').forEach((p) => p.classList.remove('active'));

  pill.classList.add('active');

  document.querySelectorAll('#s3-table-body tr').forEach((tr) => {

   tr.hidden = f !== 'todos' && tr.getAttribute('data-row-s3') !== f;

  });

 });

});



document.getElementById('s3-chips-container').addEventListener('click', (e) => {

 if (e.target.classList.contains('remove-chip')) {

  e.target.parentElement.remove();

  mostrarToast('Etiqueta eliminada.');

 }

});



document.getElementById('btn-add-chip').addEventListener('click', () => {

 const input = document.getElementById('s3-new-chip');

 const val = input.value.trim();

 if (!val) return;

 const span = document.createElement('span');

 span.className = 'chip';

 span.innerHTML = `${val} <button type="button" class="remove-chip" aria-label="Quitar etiqueta ${val}">×</button>`;

 document.getElementById('s3-chips-container').appendChild(span);

 input.value = '';

 mostrarToast(`Etiqueta "${val}" agregada.`);

});



const sliderS3 = document.getElementById('s3-priority-slider');

sliderS3.addEventListener('input', () => {

 const val = Number(sliderS3.value);

 document.getElementById('s3-priority-val').textContent = `${val}%`;

 const enfoque = val >= 65 ? 'Rentabilidad' : val >= 35 ? 'Equilibrio' : 'Volumen rápido';

 document.getElementById('s3-priority-mode').textContent = enfoque;

 document.getElementById('s3-ai-explain').innerHTML =

  `<strong>Explicabilidad IA:</strong> Con prioridad al ${val}% (${enfoque}), se ajustan las alertas de clientes inactivos y oportunidades según tu criterio.`;

});



const resumenPrevio = document.getElementById('s3-resumen-previo');

document.getElementById('btn-cotizar-s3').addEventListener('click', () => {

 const chips = Array.from(document.querySelectorAll('#s3-chips-container .chip'))

  .map((c) => c.textContent.replace('×', '').trim())

  .join(', ');

 document.getElementById('s3-resumen-texto').textContent =

  `Costos revisados (S/ 2,180), tiempo operativo 4.5h, prioridad comercial ${sliderS3.value}% y etiquetas: ${chips || 'Ninguna'}.`;

 resumenPrevio.hidden = false;

 mostrarToast('Resumen previo generado. Revisa antes de confirmar.');

});



document.getElementById('btn-cerrar-resumen-s3').addEventListener('click', () => {

 resumenPrevio.hidden = true;

});



document.getElementById('btn-confirmar-envio-s3').addEventListener('click', (e) => {

 const btn = e.currentTarget;

 btn.disabled = true;

 btn.className = 'btn-disabled';

 btn.textContent = '⏳ Confirmando...';

 emitirTonoConfirmacion();



 setTimeout(() => {

  btn.textContent = '✅ Cotización enviada';

  mostrarToast('🔔 Cotización confirmada y enviada (confirmación visual y sonora).');

  setTimeout(() => {

   btn.disabled = false;

   btn.className = 'btn-accent';

   btn.textContent = '✅ Confirmar y enviar cotización';

   resumenPrevio.hidden = true;

  }, 1800);

 }, 500);

});



function emitirTonoConfirmacion() {

 try {

  const AudioCtx = window.AudioContext || window.webkitAudioContext;

  if (!AudioCtx) return;

  const ctx = new AudioCtx();

  const osc = ctx.createOscillator();

  const gain = ctx.createGain();

  osc.type = 'sine';

  osc.frequency.value = 660;

  gain.gain.value = 0.08;

  osc.connect(gain);

  gain.connect(ctx.destination);

  osc.start();

  osc.stop(ctx.currentTime + 0.15);

 } catch (_) {}

}