import SnippetItem from "../SnippetItem";

function SnippetList({ snippets, onDeleteSnippet, onCopy }) {
    return (
        <div>
            {snippets.map((snippet) => (
                <SnippetItem
                    key={snippet.id}
                    snippet={snippet}
                    onDeleteSnippet={onDeleteSnippet}
                    onCopy={onCopy}
                />  
            ))}
        </div>
    );
}   

export default SnippetList;