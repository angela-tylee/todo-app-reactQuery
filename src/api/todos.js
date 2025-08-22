const STORAGE_KEY = 'tasks';

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const loadTasks = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (err) {
    console.error('Failed to load tasks', err);
    return [];
  }
};

const saveTasks = (tasks) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (err) {
    console.error('Failed to save tasks', err);
  }
};

export async function getTodos() {
  await delay(150);
  return loadTasks();
}

export async function addTodo(taskText) {
  await delay(100);
  const current = loadTasks();
  const newTask = {
    id: Date.now(),
    task: taskText,
    isCompleted: false
  };
  const next = [...current, newTask];
  saveTasks(next);
  return newTask;
}

export async function toggleTodo({ id, isCompleted }) {
  await delay(80);
  const current = loadTasks();
  const next = current.map((t) => (t.id === id ? { ...t, isCompleted } : t));
  saveTasks(next);
  return { id, isCompleted };
}

export async function deleteTodo(id) {
  await delay(80);
  const current = loadTasks();
  const next = current.filter((t) => t.id !== id);
  saveTasks(next);
  return id;
}

export async function clearCompleted() {
  await delay(80);
  const current = loadTasks();
  const next = current.filter((t) => !t.isCompleted);
  saveTasks(next);
  return next.length;
}


