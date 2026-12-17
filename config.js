// URL de l'aplicació web d'Apps Script
window.API_URL = 'https://script.google.com/macros/s/AKfycbwyqISDWmEm0IN5Bjp2FCeOa_-Zd_LkJ66Ahut1KGummwMZsYB2bOVjafI46e2y5CxdFw/exec';

window.api = async function (data) {
  const r = await fetch(window.API_URL, { method: 'POST', body: JSON.stringify(data) });
  const j = await r.json();
  if (!j.ok) throw new Error(j.error || 'Alguna cosa ha fallat');
  return j;
};
