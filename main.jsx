import { useState, useEffect } from "react";

export default function Tasks() {
  const [tasks, setTasks] = useState(JSON.parse(localStorage.getItem("tasks")) || []);
  const [input, setInput] = useState("");

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (!input) return;
    setTasks([...tasks, { text: input, done: false }]);
    setInput("");
  };

  const toggle = (i) => {
    let t = [...tasks];
    t[i].done = !t[i].done;
    setTasks(t);
  };

  const remove = (i) => {
    setTasks(tasks.filter((_, index) => index !== i));
  };

  return (
    <div className="card">
      <h2>Tasks</h2>
      <input value={input} onChange={e => setInput(e.target.value)} />
      <button onClick={addTask}>Add</button>

      <ul>
        {tasks.map((t, i) => (
          <li key={i} className={t.done ? "done" : ""}>
            <span onClick={() => toggle(i)}>{t.text}</span>
            <button onClick={() => remove(i)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}