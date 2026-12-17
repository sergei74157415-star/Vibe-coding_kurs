(() => {
  'use strict';

  const form = document.querySelector('#habit-form');
  const input = document.querySelector('#habit-input');
  const list = document.querySelector('#habit-list');
  const emptyState = document.querySelector('#empty-state');
  const statusMessage = document.querySelector('#status-message');

  if (!form || !input || !list || !emptyState || !statusMessage) return;

  // Intentionally in memory only. Persistence is an optional bonus lesson.
  const habits = [];
  let nextId = 1;

  function render() {
    list.replaceChildren();
    const hasHabits = habits.length > 0;
    emptyState.hidden = hasHabits;
    list.hidden = !hasHabits;

    habits.forEach((habit) => {
      const item = document.createElement('li');
      item.className = habit.done ? 'habit-item is-done' : 'habit-item';

      const name = document.createElement('span');
      name.className = 'habit-name';
      // User-entered values are inserted as text, never interpreted as HTML.
      name.textContent = habit.name;

      const toggle = document.createElement('button');
      toggle.type = 'button';
      toggle.className = 'toggle-button';
      toggle.dataset.habitId = String(habit.id);
      toggle.setAttribute('aria-pressed', String(habit.done));
      toggle.textContent = habit.done ? 'Сделано ✓' : 'Отметить сегодня';
      toggle.setAttribute(
        'aria-label',
        habit.done
          ? `Снять отметку: ${habit.name}`
          : `Отметить выполненной сегодня: ${habit.name}`
      );

      item.append(name, toggle);
      list.append(item);
    });
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = input.value.trim();

    if (!name) {
      statusMessage.textContent = 'Напиши название привычки — пустая запись не добавлена.';
      input.focus();
      return;
    }

    habits.push({ id: nextId, name, done: false });
    nextId += 1;
    input.value = '';
    render();
    statusMessage.textContent = `Добавлено: ${name}.`;
    input.focus();
  });

  list.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-habit-id]');
    if (!button) return;

    const habit = habits.find((item) => item.id === Number(button.dataset.habitId));
    if (!habit) return;

    habit.done = !habit.done;
    render();
    statusMessage.textContent = habit.done
      ? `${habit.name}: отмечено как сделанное сегодня.`
      : `${habit.name}: отметка снята.`;
  });

  render();
})();
