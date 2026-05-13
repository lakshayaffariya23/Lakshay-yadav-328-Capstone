import { useState, useEffect } from "react";

export default function Notes() {
  const [notes, setNotes] = useState(JSON.parse(localStorage.getItem("notes")) || []);
  const [input, setInput] = useState("");

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  return (
    <div className="card">
      <h2>Notes</h2>
      <textarea value={input} onChange={e => setInput(e.target.value)} />
      <button onClick={() => {
        setNotes([...notes, input]);
        setInput("");
      }}>Save</button>

      <ul>
        {notes.map((n, i) => <li key={i}>{n}</li>)}
      </ul>
    </div>
  );
}