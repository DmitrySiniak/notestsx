import { useState } from "react";
import type { Note } from "./types";
import CreateNoteForm from "./CreateNoteForm";
import NoteList from "./NoteList";

export default function App() {
  const [notes, setNotes] = useState<Note[]>([]);

  function handleCreate(note: Note) {
    setNotes([...notes, note]);
  }

  function handleDelete(id: number) {
    const filteredNotes = notes.filter((note) => note.id !== id);
    setNotes(filteredNotes);
  }

  return (
    <>
      <h1>Notes</h1>
      <CreateNoteForm onSubmit={handleCreate} />
      <NoteList notes={notes} onDelete={handleDelete} />
    </>
  );
}
