import "./App.css";
import SnippetList from "./src/SnippetList";
import SnipetForm from "./SnippetForm";
import SnippetItem from "./SnippetItem";
import { useState, useEffect } from "react";


  function App() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tagInput, setTagInput] = useState("");
  const [snippets, setSnippets] = useState(() => {
    const storedSnippets = localStorage.getItem("snippets");
    return storedSnippets ? JSON.parse(storedSnippets) : [];
  });
  const [searchText, setSearchText] = useState("");

  const [selectedTag, setSelectedTag] = useState("all");

  useEffect(() => {
  localStorage.setItem('snippets', JSON.stringify(snippets));
  }, [snippets]);
  

  function handleAddSnippet() {
    if (!title.trim() || !content.trim())  return;

    const newSnippet = {
      id: Date.now(),
      title: title.trim(),
      content: content.trim(),
      tags: tagInput
      .split(',')
      .map(tag => tag.trim())
      .filter(tag => tag)
    };

    setSnippets([...snippets, newSnippet]);
    setTitle('');
    setContent('');
    setTagInput('');
  }

  function handleDeleteSnippet(id) {
    const filtredSnippets = snippets.filter(snippet => snippet.id !== id);
    setSnippets(filtredSnippets);
  }

  function handleCopy(content) {
    navigator.clipboard.writeText(content)
  }

  const allTags = [
  ...new Set(snippets.flatMap((snippet) => snippet.tags))
  ];

  const filteredSnippets = snippets.filter((snippet) => {
  　const keyword = searchText.toLowerCase();

  const matchesSearch =
    snippet.title.toLowerCase().includes(keyword) ||
    snippet.content.toLowerCase().includes(keyword) ||
    snippet.tags.join(", ").toLowerCase().includes(keyword);

  const matchesTag =
    selectedTag === "all" || snippet.tags.includes(selectedTag);

  return matchesSearch && matchesTag;
});



  return (
  <div className="app">
    <h1>スニペットリスト</h1>

    <SnipetForm
      title={title}
      setTitle={setTitle}
      content={content}
      setContent={setContent}
      tagInput={tagInput}
      setTagInput={setTagInput}
      handleAddSnippet={handleAddSnippet}
    />

    <hr />

    <div className="search-area">
      <input
        type="text"
        placeholder="検索..."
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
      />

      <select
        value={selectedTag}
        onChange={(e) => setSelectedTag(e.target.value)}
      >
        <option value="all">すべてのタグ</option>

        {allTags.map((tag) => (
          <option key={tag} value={tag}>
            {tag}
          </option>
        ))}
      </select>
    </div>

    <SnippetList
      snippets={filteredSnippets}
      onDeleteSnippet={handleDeleteSnippet}
      onCopy={handleCopy}
    />
  </div>
);
}

export default App;