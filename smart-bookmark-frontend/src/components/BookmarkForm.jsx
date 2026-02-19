import { useState, useEffect } from "react";

function BookmarkForm({ addBookmark, updateBookmark, editingBookmark }) {
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");

  useEffect(() => {
    if (editingBookmark) {
      setTitle(editingBookmark.title);
      setUrl(editingBookmark.url);
    }
  }, [editingBookmark]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title || !url) {
      alert("Please fill all fields");
      return;
    }

    if (editingBookmark) {
      updateBookmark(editingBookmark._id, { title, url });
    } else {
      addBookmark({ title, url });
    }

    setTitle("");
    setUrl("");
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="url"
        placeholder="Enter URL"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
      />

      <button type="submit">
        {editingBookmark ? "Update Bookmark" : "Add Bookmark"}
      </button>
    </form>
  );
}

export default BookmarkForm;
