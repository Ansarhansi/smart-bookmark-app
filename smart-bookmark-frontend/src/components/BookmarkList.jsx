import BookmarkItem from "./BookmarkItem";

function BookmarkList({ bookmarks, deleteBookmark, setEditingBookmark }) {
  return (
    <div className="bookmark-grid">
      {bookmarks.map((bookmark) => (
        <BookmarkItem
          key={bookmark._id}
          bookmark={bookmark}
          deleteBookmark={deleteBookmark}
          setEditingBookmark={setEditingBookmark}
        />
      ))}
    </div>
  );
}

export default BookmarkList;
