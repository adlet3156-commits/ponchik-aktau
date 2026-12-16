const filters = document.querySelector('.filters');
const buttons = Array.from(filters.querySelectorAll('button'));
const entries = document.querySelectorAll('#menu-list [data-kind]');

function selectMenu(category) {
  buttons.forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.filter === category));
  });
  entries.forEach(entry => {
    entry.hidden = category !== 'all' && entry.dataset.kind !== category;
  });
}

buttons.forEach(button => {
  button.addEventListener('click', () => selectMenu(button.dataset.filter));
});
filters.hidden = false;
