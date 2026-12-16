const dishes = [
  { name: 'Bolinho de chuva da casa', category: 'Para começar', description: 'Massa leve, ervas frescas e molho de pimenta doce.', icon: '✿' },
  { name: 'Cuscuz de abraço', category: 'Da casa', description: 'Cuscuz amarelinho, legumes tostados e manteiga de garrafa.', icon: '❋' },
  { name: 'Moqueca de domingo', category: 'Da casa', description: 'Leite de coco, dendê suave, arroz soltinho e farofa.', icon: '◉' },
  { name: 'Pão de queijo quentinho', category: 'Para começar', description: 'Casquinha dourada, miolo macio. Feito na hora.', icon: '✳' },
  { name: 'Bolo de milho cremoso', category: 'Doces', description: 'Receita de família com um toque de canela.', icon: '❋' },
  { name: 'Doce de banana', category: 'Doces', description: 'Banana da estação, cozida devagar e servida com creme.', icon: '♡' }
];
const grid = document.querySelector('#dish-grid');
function render(category = 'Todos') {
  grid.replaceChildren();
  dishes.filter(dish => category === 'Todos' || dish.category === category).forEach(dish => {
    const card = document.createElement('article'); card.className = 'dish-card';
    const symbol = document.createElement('span'); symbol.className = 'dish-symbol'; symbol.setAttribute('aria-hidden', 'true'); symbol.textContent = dish.icon;
    const label = document.createElement('span'); label.className = 'dish-category'; label.textContent = dish.category;
    const title = document.createElement('h3'); title.textContent = dish.name;
    const text = document.createElement('p'); text.textContent = dish.description;
    card.append(symbol, label, title, text); grid.append(card);
  });
}
document.querySelectorAll('.menu-filter').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('.menu-filter').forEach(item => { const active = item === button; item.classList.toggle('active', active); item.setAttribute('aria-pressed', String(active)); });
  render(button.dataset.category);
}));
render();
