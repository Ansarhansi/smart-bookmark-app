import { useEffect, useState } from "react";
import API from "./api";
import BookmarkForm from "./components/BookmarkForm";
import BookmarkList from "./components/BookmarkList";
import "./App.css";

function App() {
  const [bookmarks, setBookmarks] = useState([]);
  const [editingBookmark, setEditingBookmark] = useState(null);

  const fetchBookmarks = async () => {
    const res = await API.get("/");
    setBookmarks(res.data);
  };

  useEffect(() => {
    fetchBookmarks();
  }, []);

  const addBookmark = async (data) => {
    await API.post("/", data);
    fetchBookmarks();
  };

  const updateBookmark = async (id, data) => {
    await API.put(`/${id}`, data);
    setEditingBookmark(null);
    fetchBookmarks();
  };

  const deleteBookmark = async (id) => {
    await API.delete(`/${id}`);
    fetchBookmarks();
  };

  return (
    <div className="container">
      <h1>📌 Smart Bookmark Manager</h1>

      <BookmarkForm
        addBookmark={addBookmark}
        updateBookmark={updateBookmark}
        editingBookmark={editingBookmark}
      />

      <BookmarkList
        bookmarks={bookmarks}
        deleteBookmark={deleteBookmark}
        setEditingBookmark={setEditingBookmark}
      />
    </div>
  );
}

export default App;
