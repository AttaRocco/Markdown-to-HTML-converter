function convertMarkdown() {
    let markdownInput = document.getElementById('markdown-input').value;
    markdownInput = markdownInput.replace(/^(#{1,3})[ \t]*(.+)$/gm, (match, hashes, content) => {
        const level = hashes.length;
        return `<h${level}>${content}</h${level}>`;
    });
    markdownInput = markdownInput.replace(/__(.*?)__/g, '<strong>$1</strong>');
    markdownInput = markdownInput.replace(/\*\*(.*?)\*\*/gm, '<strong>$1</strong>');
    markdownInput = markdownInput.replace(/_(.*?)_/g, '<em>$1</em>');
    markdownInput = markdownInput.replace(/\*(.*?)\*/gm, '<em>$1</em>');
    markdownInput = markdownInput.replace(/`(.*?)`/g, '<code>$1</code>');
    markdownInput = markdownInput.replace(/!\[(.*?)\]\((.*?)\)/g, '<img alt="$1" src="$2">');
    markdownInput = markdownInput.replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2">$1</a>');
    markdownInput = markdownInput.replace(/^\s*[-*+]\s+(.*)$/gm, '<li>$1</li>');
    markdownInput = markdownInput.replace(/<\/li>\s*<li>/g, '</li><li>');
    markdownInput = markdownInput.replace(/(<li>.*<\/li>)/g, '<ul>$1</ul>');
    markdownInput = markdownInput.replace(/^\s*>\s*(.*)$/gm, '<blockquote>$1</blockquote>');
    markdownInput.addEventListener('input', () => {
    const htmlOutput = convertMarkdown();

    document.getElementById('html-output').textContent = htmlOutput;
    document.getElementById('preview').innerHTML = htmlOutput;
    });
    return markdownInput;
}