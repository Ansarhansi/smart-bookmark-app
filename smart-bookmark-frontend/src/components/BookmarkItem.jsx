function BookmarkItem({ bookmark, deleteBookmark, setEditingBookmark }) {
  return (
    <div className="card">
      <h3 className="title">{bookmark.title}</h3>

      <a href={bookmark.url} target="_blank" rel="noreferrer" className="link">
        {bookmark.url}
      </a>

      <div className="buttons">
        <button onClick={() => setEditingBookmark(bookmark)}>Edit</button>

        <button onClick={() => deleteBookmark(bookmark._id)}>Delete</button>
      </div>
    </div>
  );
}

export default BookmarkItem;
