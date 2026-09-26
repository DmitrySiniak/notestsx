import type { Note } from "./types";

interface Props {
  note: Note;
  onDelete: (id: number) => void;
}

export default function NoteCard({ note, onDelete }: Props) {
  return (
    <div>
      <h2>{note.title}</h2>
      <p>{note.content}</p>
      <p>{note.createdAt.toLocaleDateString()}</p>
      <p>{note.hidden ? "Hidden" : "Visible"}</p>
      <p>{note.tags}</p>

      <button onClick={() => onDelete(note.id)}>Delete</button>
    </div>
  );
}
