// The habits on the start page can be checked off, like in the app.
const habits = [...document.querySelectorAll('.habit')];
const fill = document.querySelector('.ring .fill');
const count = document.querySelector('#count');
const says = document.querySelector('#says');

function show() {
  const done = habits.filter((h) => h.getAttribute('aria-pressed') === 'true').length;
  const left = habits.length - done;
  count.textContent = `${done}/${habits.length}`;
  fill.style.strokeDashoffset = 201 * (1 - done / habits.length);
  says.textContent = left ? `${left} left today. Tap one.` : 'All done for today!';
}

for (const habit of habits) {
  habit.addEventListener('click', () => {
    habit.setAttribute('aria-pressed', habit.getAttribute('aria-pressed') !== 'true');
    show();
  });
}
show();
