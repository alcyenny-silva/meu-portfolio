const list = document.querySelector('#task-list');
const form = document.querySelector('#task-form');
const emptyState = document.querySelector('#empty-state');
const progress = document.querySelector('#progress');
const filters = [...document.querySelectorAll('.filter')];
const storageKey = 'agenda-leve-tasks-v1';
let tasks = [];
let currentFilter = 'Todas';

try { tasks = JSON.parse(localStorage.getItem(storageKey) || '[]'); } catch { tasks = []; }
document.querySelector('#today').textContent = new Intl.DateTimeFormat('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date()).toUpperCase();

function save() { localStorage.setItem(storageKey, JSON.stringify(tasks)); }
function render() {
  list.replaceChildren();
  const visible = tasks.filter(task => currentFilter === 'Todas' || (currentFilter === 'A fazer' ? !task.done : task.done));
  visible.forEach(task => {
    const item = document.createElement('li'); item.className = `task-item${task.done ? ' done' : ''}`;
    const checkbox = document.createElement('input'); checkbox.type = 'checkbox'; checkbox.className = 'task-check'; checkbox.checked = task.done; checkbox.setAttribute('aria-label', `Marcar ${task.text} como ${task.done ? 'a fazer' : 'concluída'}`);
    checkbox.addEventListener('change', () => { task.done = checkbox.checked; save(); render(); });
    const copy = document.createElement('div'); copy.className = 'task-copy';
    const name = document.createElement('span'); name.className = 'task-name'; name.textContent = task.text;
    const meta = document.createElement('span'); meta.className = 'task-meta'; meta.textContent = task.category;
    copy.append(name, meta);
    const remove = document.createElement('button'); remove.className = 'delete-task'; remove.type = 'button'; remove.textContent = '×'; remove.setAttribute('aria-label', `Excluir ${task.text}`);
    remove.addEventListener('click', () => { tasks = tasks.filter(item => item.id !== task.id); save(); render(); });
    item.append(checkbox, copy, remove); list.append(item);
  });
  const doneCount = tasks.filter(task => task.done).length;
  progress.textContent = `${doneCount} de ${tasks.length} ${tasks.length === 1 ? 'tarefa concluída' : 'tarefas concluídas'}`;
  emptyState.hidden = visible.length > 0;
  emptyState.textContent = tasks.length === 0 ? 'Sua lista está livre. Adicione uma tarefa para começar 🌱' : 'Nenhuma tarefa nesta lista. Que tal mudar o filtro?';
}
form.addEventListener('submit', event => {
  event.preventDefault(); const data = new FormData(form); const text = String(data.get('task')).trim(); if (!text) return;
  tasks.unshift({ id: crypto.randomUUID(), text, category: String(data.get('category')), done: false }); save(); form.reset(); document.querySelector('#task-input').focus(); render();
});
filters.forEach(button => button.addEventListener('click', () => { currentFilter = button.dataset.filter; filters.forEach(filter => { const active = filter === button; filter.classList.toggle('active', active); filter.setAttribute('aria-pressed', String(active)); }); render(); }));
document.querySelector('#clear-done').addEventListener('click', () => { tasks = tasks.filter(task => !task.done); save(); render(); });
render();
