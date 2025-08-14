import { countries } from './countries.js';

// Завантажуємо шаблон з файлу
async function loadTemplate(url) {
  const response = await fetch(url);
  const templateText = await response.text();
  return Handlebars.compile(templateText);
}

async function renderCountries() {
  const template = await loadTemplate('./templates/country-card.hbs');
  const container = document.getElementById('countries-container');
  
  countries.forEach(country => {
    const html = template(country);
    container.innerHTML += html;
  });
}

renderCountries();
