import { useState } from "react";
import type { Note } from "./types";
import styles from "./CreateNoteForm.module.css";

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
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.field}>
        <input
          className={styles.input}
          type="text"
          placeholder="Add title"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (e.target.value.trim()) {
              setTitleError("");
            }
          }}
        />

        {errorTitle && <p className={styles.error}>{errorTitle}</p>}
      </div>

      <input
        className={styles.input}
        type="text"
        placeholder="Add content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <div className={styles.field}>
        <input
          className={styles.input}
          type="text"
          placeholder="Add tags"
          value={tags}
          onChange={(e) => {
            setTags(e.target.value);
            setTagsError("");
          }}
        />

        {tagsError && <p className={styles.error}>{tagsError}</p>}
      </div>

      <label className={styles.checkboxLabel}>
        <input
          className={styles.checkbox}
          type="checkbox"
          checked={isHidden}
          onChange={(e) => setHidden(e.target.checked)}
        />
        Hidden
      </label>

      <button className={styles.button} type="submit">
        Add note
      </button>
    </form>
  );
}
