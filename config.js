// Enganxa aquí la URL de la teva aplicació web d'Apps Script (acaba en /exec)
window.API_URL = 'https://script.google.com/macros/s/PEGA-AQUI-TU-ID/exec';

window.api = async function (data) {
  const r = await fetch(window.API_URL, { method: 'POST', body: JSON.stringify(data) });
  const j = await r.json();
  if (!j.ok) throw new Error(j.error || 'Alguna cosa ha fallat');
  return j;
};
