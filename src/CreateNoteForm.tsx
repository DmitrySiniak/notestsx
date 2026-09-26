import { useState } from "react";
import type { Note } from "./types";

interface Props {
  onSubmit: (note: Note) => void;
}

export default function CreateNoteForm({ onSubmit }: Props) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [isHidden, setHidden] = useState(false);
  const [tags, setTags] = useState("");
  const [errorTitle, setTitleError] = useState("");
  const [tagsError, setTagsError] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    let hasError = false;

    if (!title.trim()) {
      setTitleError("Title is required");
      hasError = true;
    }

    const currentTags = tags
      .split(",")
      .map((tag) => tag.trim())
      .filter((tag) => !!tag);

    if (currentTags.length > 5) {
      setTagsError("You can only add up to 5 tags");
      hasError = true;
    }

    if (hasError) return;

    const note: Note = {
      id: Date.now().toString(),
      title: title.trim(),
      content: content,
      createdAt: new Date(),
      hidden: isHidden,
      tags: currentTags,
    };

    onSubmit(note);

    setTitle("");
    setContent("");
    setHidden(false);
    setTitleError("");
    setTags("");
    setTagsError("");
  }

  return (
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
  );
}
