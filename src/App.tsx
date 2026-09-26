import { useState } from "react";

interface Note {
  id: number;
  title: string;
  content: string;
  createdAt: Date;
  hidden: boolean;
  tags: string;
}

function App() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [isHidden, setHidden] = useState(false);
  const [tags, setTags] = useState("");
  const [errorTitle, setTitleError] = useState("");
  const [tagsError, setTagsError] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!title.trim()) {
      setTitleError("Title is required");
      return;
    }

    const currentTags = tags
      .split(",")
      .map((tag) => tag.trim())
      .filter((tag) => !!tag);
    if (currentTags.length > 5) {
      setTagsError("You can only add up to 5 tags");
      return;
    }

    const note = {
      id: Date.now(),
      title: title.trim(),
      content: content,
      createdAt: new Date(),
      hidden: isHidden,
      tags: tags,
    };

    setNotes([...notes, note]);
    setTitle("");
    setContent("");
    setHidden(false);
    setTitleError("");
    setTags("");
    setTagsError("");
  }

  function handleDelete(id: number) {
    const filteredNotes = notes.filter((note) => note.id !== id);
    setNotes(filteredNotes);
  }

  return (
    <>
      <h1>Notes</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Add title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        {errorTitle && <p>{errorTitle}</p>}

        <input
          type="textarea"
          placeholder="Add content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <input
          type="text"
          placeholder="Add tags"
          value={tags}
          onChange={(e) => setTags(e.target.value)}
        />

        {tagsError && <p>{tagsError}</p>}

        <label>
          <input
            type="checkbox"
            checked={isHidden}
            onChange={(e) => setHidden(e.target.checked)}
          />
          Hidden
        </label>

        <button type="submit">Add note</button>
      </form>

      {notes.map((note) => (
        <div key={note.id}>
          <h2>{note.title}</h2>
          <p>{note.content}</p>
          <p>{note.createdAt.toLocaleDateString()}</p>
          <p>{note.hidden ? "Hidden" : "Visible"}</p>
          <p>{note.tags}</p>
          <button onClick={() => handleDelete(note.id)}>Delete</button>
        </div>
      ))}
    </>
  );
}

export default App;
