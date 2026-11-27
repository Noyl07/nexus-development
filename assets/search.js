const trigger = document.querySelector('[data-open-search]');
const dialog = document.querySelector('.search-dialog');
const input = document.querySelector('#search-query');
const status = document.querySelector('.search-status');
const results = document.querySelector('.search-results');

function normalize(text) {
  return text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
}

const entries = [
  ['Guide NEXUS', 'Retrouve la présentation du script, les onglets et les parcours guidés.', 'NEXUS_V11_site_interactif.html#/nexus/intro', 'tutoriel profils paramètres'],
  ['Branchements Titan Two', 'Choisis ta console et trouve les schémas de branchement du Titan Two.', 'branchement.html', 'ps5 xbox'],
  ['Branchements PS5', 'Choisis la sortie PS5 ou PS4 dans AimForge selon ton adaptateur.', 'branchement.html#ps5', 'câble console playstation protocole'],
  ['P5General', 'Branche le P5General de Besavior sur une entrée du Titan Two.', 'branchement.html#p5general', 'ps5 playstation'],
  ['Frinkey P5 · P5Core', 'Retrouve le câblage du P5Core sur PS5.', 'branchement.html#frinkey', 'ps5 playstation'],
  ['P5Mate', 'Utilise la sortie PS4 dans AimForge et retrouve le montage sur PS5.', 'branchement.html#p5mate', 'ps5 playstation besavior p5mate pro'],
  ['Cronus Zen', 'Retrouve le montage historique sur PS5 avec la sortie PS4 dans AimForge.', 'branchement.html#cronus', 'ps5 playstation bypass zen link'],
  ['DualSense Edge', 'Active Edge Fix dans AimForge pour la DualSense Edge.', 'branchement.html#edge-fix', 'ps5 playstation manette'],
  ['Branchements Xbox', 'Prépare le montage filaire sur Xbox Series X|S ou Xbox One.', 'branchement.html#xbox', 'câble console sortie'],
  ['Carte de capture Elgato', 'Branche une 4K S ou 4K X et désactive le HDCP sur PS5 avant la capture.', 'elgato.html#capture', 'xbox hdmi usb vidéo écran boîtier'],
  ['Source vidéo dans AimForge', 'Sélectionne l’Elgato 4K S ou 4K X et vérifie que l’image de la PS5 s’affiche dans l’aperçu.', 'elgato.html#aimforge-video', 'capture aperçu preview hdmi écran noir démarrer'],
  ['Réglages AimForge', 'Sélectionne le Titan Two et la sortie console dans Installation.', 'branchement.html#preparation', 'appareil gpc manette envoyer prêt'],
  ['Branchements MAKCU', 'Retrouve les schémas PS5, Xbox et second PC.', 'makcu.html', 'makcu usb ferrum'],
  ['Dépannage', 'Vérifie les ports, les câbles et le protocole de sortie.', 'branchement.html#depannage', 'usb problème erreur détection'],
].map(([title, description, url, keywords]) => ({
  title,
  description,
  url,
  terms: normalize(`${title} ${description} ${keywords}`),
}));

function updateResults() {
  const words = normalize(input.value).trim().split(/\s+/).filter(Boolean);
  const matches = entries.filter((entry) => words.every((word) => entry.terms.includes(word)));
  status.textContent = 'Sujets disponibles';
  if (words.length) {
    status.textContent = matches.length
      ? `${matches.length} résultat${matches.length > 1 ? 's' : ''}`
      : 'Aucun résultat. Essaie un autre mot-clé.';
  }

  const items = matches.map(({ title, description, url }) => {
    const item = document.createElement('li');
    const link = document.createElement('a');
    const label = document.createElement('strong');
    const detail = document.createElement('small');
    link.href = url;
    label.textContent = title;
    detail.textContent = description;
    link.append(label, detail);
    item.append(link);
    return item;
  });
  results.replaceChildren(...items);
}

function openSearch() {
  if (dialog.open) return;
  input.value = '';
  updateResults();
  dialog.showModal();
}

if (typeof dialog.showModal === 'function') {
  trigger.hidden = false;
  trigger.addEventListener('click', openSearch);
  input.addEventListener('input', updateResults);
  results.addEventListener('click', (event) => {
    if (event.target.closest('a')) dialog.close();
  });
  document.addEventListener('keydown', (event) => {
    if ((event.ctrlKey || event.metaKey) && !event.altKey && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      openSearch();
    }
  });
}

function openLinkedMethod() {
  const target = document.getElementById(location.hash.slice(1));
  const method = target?.closest('details');
  if (method && !method.open) {
    method.open = true;
    target.scrollIntoView();
  }
}

window.addEventListener('hashchange', openLinkedMethod);
openLinkedMethod();
