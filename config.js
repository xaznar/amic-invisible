// Pega aquí la URL de tu aplicación web de Apps Script (termina en /exec)
window.API_URL = 'https://script.google.com/macros/s/PEGA-AQUI-TU-ID/exec';

window.api = async function (data) {
  const r = await fetch(window.API_URL, { method: 'POST', body: JSON.stringify(data) });
  const j = await r.json();
  if (!j.ok) throw new Error(j.error || 'Algo ha fallado');
  return j;
};
