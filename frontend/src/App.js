import './App.css'; // ✅ make sure this line is at the top
import React, { useState, useEffect } from "react";
import axios from "axios";
import NoteForm from "./components/NoteForm";
import NoteList from "./components/NoteList";

function App() {
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:8000/notes").then((res) => {
      setNotes(res.data);
    });
  }, []);

  const addNote = (note) => {
    axios.post("http://localhost:8000/notes", note).then(() => {
      setNotes((prev) => [...prev, note]);
    });
  };

  const deleteNote = (id) => {
    axios.delete(`http://localhost:8000/notes/${id}`).then(() => {
      setNotes((prev) => prev.filter((note) => note.id !== id));
    });
  };

  return (
    <div className="app-container">
      <h1 className="app-title">Notes App</h1>
      <NoteForm addNote={addNote} />
      <NoteList notes={notes} deleteNote={deleteNote} />
    </div>
  );
}

export default App;
