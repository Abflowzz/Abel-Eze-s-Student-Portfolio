/* planner.js — interactive academic planner
   Demonstrates: arrays + functions, DOM manipulation, event handling
   (including delegation), and localStorage-based persistence. */

(function () {
  'use strict';

  var form = document.getElementById('task-form');
  if (!form) return; // not on this page

  var input = document.getElementById('task-input');
  var dueInput = document.getElementById('task-due');
  var board = document.getElementById('ticket-board');
  var emptyState = document.getElementById('empty-state');
  var countEl = document.getElementById('task-count');
  var STORAGE_KEY = 'afe-planner-tasks';

  /** @type {{id:string, text:string, due:string, done:boolean}[]} */
  var tasks = loadTasks();

  function loadTasks() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : seedTasks();
    } catch (err) {
      return seedTasks();
    }
  }

  function seedTasks() {
    return [
      { id: makeId(), text: 'Submit CBT practice set for GST211', due: '', done: true },
      { id: makeId(), text: 'Review MFA & access control session notes', due: '', done: false },
      { id: makeId(), text: 'Draft next cybersecurity training session outline', due: '', done: false }
    ];
  }

  function saveTasks() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (err) {
      /* storage unavailable — planner still works for this session */
    }
  }

  function makeId() {
    return 'tsk-' + Math.random().toString(36).slice(2, 8);
  }

  function formatDue(due) {
    if (!due) return 'No due date';
    var d = new Date(due + 'T00:00:00');
    if (isNaN(d.getTime())) return due;
    return 'Due ' + d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
  }

  function render() {
    board.innerHTML = '';

    if (tasks.length === 0) {
      emptyState.hidden = false;
    } else {
      emptyState.hidden = true;
      tasks.forEach(function (task) {
        board.appendChild(buildTicket(task));
      });
    }

    var doneCount = tasks.filter(function (t) { return t.done; }).length;
    countEl.textContent = doneCount + ' / ' + tasks.length + ' complete';
  }

  function buildTicket(task) {
    var li = document.createElement('li');
    li.className = 'ticket' + (task.done ? ' is-done' : '');
    li.dataset.id = task.id;

    var check = document.createElement('button');
    check.type = 'button';
    check.className = 'ticket-check';
    check.setAttribute('aria-pressed', String(task.done));
    check.setAttribute('aria-label', task.done ? 'Mark task as not completed' : 'Mark task as completed');
    check.dataset.action = 'toggle';

    var body = document.createElement('div');
    body.className = 'ticket-body';

    var title = document.createElement('p');
    title.className = 'ticket-title';
    title.textContent = task.text;

    var meta = document.createElement('p');
    meta.className = 'ticket-meta';
    meta.textContent = task.id.toUpperCase() + ' · ' + formatDue(task.due);

    body.appendChild(title);
    body.appendChild(meta);

    var status = document.createElement('span');
    status.className = 'status-badge';
    status.textContent = task.done ? 'Done' : 'Open';

    var del = document.createElement('button');
    del.type = 'button';
    del.className = 'ticket-delete';
    del.dataset.action = 'delete';
    del.setAttribute('aria-label', 'Delete task: ' + task.text);
    del.innerHTML = '&times;';

    li.appendChild(check);
    li.appendChild(body);
    li.appendChild(status);
    li.appendChild(del);
    return li;
  }

  function addTask(text, due) {
    tasks.push({ id: makeId(), text: text, due: due || '', done: false });
    saveTasks();
    render();
  }

  function toggleTask(id) {
    tasks = tasks.map(function (t) {
      if (t.id === id) t.done = !t.done;
      return t;
    });
    saveTasks();
    render();
  }

  function deleteTask(id) {
    tasks = tasks.filter(function (t) { return t.id !== id; });
    saveTasks();
    render();
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var text = input.value.trim();
    if (!text) {
      input.focus();
      return;
    }
    addTask(text, dueInput.value);
    form.reset();
    input.focus();
  });

  // Event delegation: one listener handles every current and future ticket
  board.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-action]');
    if (!btn) return;
    var ticket = btn.closest('.ticket');
    var id = ticket && ticket.dataset.id;
    if (!id) return;

    if (btn.dataset.action === 'toggle') toggleTask(id);
    if (btn.dataset.action === 'delete') deleteTask(id);
  });

  render();
})();
