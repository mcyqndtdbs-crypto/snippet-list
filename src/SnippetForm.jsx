function SnipetForm({
  title,
  setTitle,
  content,
  setContent,
  tagInput,
  setTagInput,
  handleAddSnippet,
}) {
  return (
    <div className="form-area">
      <input
        type="text"
        placeholder="タイトル"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <br />

      <textarea
        placeholder="内容"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <br />

      <input
        type="text"
        placeholder="タグ（カンマ区切り）"
        value={tagInput}
        onChange={(e) => setTagInput(e.target.value)}
      />

      <br />

      <button onClick={handleAddSnippet}>登録</button>
    </div>
  );
}

export default SnipetForm;