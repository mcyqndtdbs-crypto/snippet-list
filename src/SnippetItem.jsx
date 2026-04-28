function SnippetItem({ snippet, onDeleteSnippet, onCopy }) {
  return (
    <div className="snippet-card">
      <h2>{snippet.title}</h2>
      <p className="snippet-content">{snippet.content}</p>
      <p className="tag-text">タグ: {snippet.tags.join(", ")}</p>

      <button
        className="delete-btn"
        onClick={() => onDeleteSnippet(snippet.id)}
      >
        削除
      </button>

      <button
        className="copy-btn"
        onClick={() => onCopy(snippet.content)}
      >コピー
      </button>
    </div>
  );
}

export default SnippetItem;