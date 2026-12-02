import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import './MarkdownContent.css';

const MarkdownContent = ({ children }) => (
  <div className="markdown-content">
    <Markdown remarkPlugins={[remarkGfm]}>{children}</Markdown>
  </div>
);

export default MarkdownContent;
