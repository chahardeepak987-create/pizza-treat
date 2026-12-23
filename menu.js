// Keep all dishes in HTML so the menu also works without JavaScript.
const search = document.querySelector('#search');
const filters = document.querySelector('#filters');
const picker = document.querySelector('#category');
const groups = document.querySelectorAll('.group');
const statusLine = document.querySelector('#status');
const clear = document.querySelector('#clear');
const normalise = value => value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
let category = 'all';

function updateMenu() {
  const words = normalise(search.value.trim()).split(/\s+/);
  let count = 0;
  for (const group of groups) {
    let visible = 0;
    const inCategory = category === 'all' || category === group.dataset.group;
    for (const dish of group.querySelectorAll('li')) {
      const categoryName = picker.querySelector('[value="' + group.dataset.group + '"]').textContent;
      const label = normalise([categoryName, group.querySelector('h3').textContent,
        dish.querySelector('h4').textContent, dish.querySelector('p')?.textContent || ''].join(' '));
      dish.hidden = !inCategory || !words.every(word => label.includes(word));
      if (!dish.hidden) visible++;
    }
    group.hidden = visible === 0;
    count += visible;
  }
  document.querySelector('#empty').hidden = count > 0;
  statusLine.textContent = count === 1 ? '1 item shown' : count + ' items shown';
}

function selectCategory(value) {
  category = value;
  picker.value = value;
  for (const button of filters.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button.dataset.type === category));
  }
  updateMenu();
}
search.closest("label").hidden = false;
filters.hidden = false;
picker.closest('label').hidden = false;
picker.addEventListener('change', () => selectCategory(picker.value));
filters.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (button) selectCategory(button.dataset.type);
});
search.addEventListener('input', updateMenu);
clear.addEventListener('click', () => {
  search.value = '';
  selectCategory('all');
  search.focus();
});
updateMenu();
