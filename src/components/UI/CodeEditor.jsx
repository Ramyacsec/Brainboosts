import React, { useEffect, useRef } from 'react';
import Prism from 'prismjs';
import 'prismjs/themes/prism-tomorrow.css';
import 'prismjs/components/prism-javascript';
import 'prismjs/components/prism-css';
import 'prismjs/components/prism-markup';

const CodeEditor = ({ code, language, onChange, readOnly = false }) => {
  const textareaRef = useRef(null);
  const highlightRef = useRef(null);

  useEffect(() => {
    if (highlightRef.current) {
      Prism.highlightElement(highlightRef.current);
    }
  }, [code, language]);

  const handleScroll = (e) => {
    if (highlightRef.current) {
      highlightRef.current.scrollTop = e.target.scrollTop;
      highlightRef.current.scrollLeft = e.target.scrollLeft;
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const start = e.target.selectionStart;
      const end = e.target.selectionEnd;
      const value = e.target.value;
      const newValue = value.substring(0, start) + '  ' + value.substring(end);
      onChange(newValue);
      
      // Restore cursor position
      setTimeout(() => {
        e.target.selectionStart = e.target.selectionEnd = start + 2;
      }, 0);
    }
  };

  return (
    <div className="relative w-full h-full font-mono text-sm">
      <div className="absolute inset-0 overflow-hidden rounded-lg border border-gray-300 dark:border-gray-600">
        {/* Syntax highlighted background */}
        <pre
          ref={highlightRef}
          className="absolute inset-0 p-4 m-0 overflow-auto bg-gray-900 text-transparent pointer-events-none whitespace-pre-wrap break-words"
          style={{ color: 'transparent' }}
        >
          <code className={`language-${language}`}>{code}</code>
        </pre>
        
        {/* Editable textarea */}
        <textarea
          ref={textareaRef}
          value={code}
          onChange={(e) => onChange(e.target.value)}
          onScroll={handleScroll}
          onKeyDown={handleKeyDown}
          readOnly={readOnly}
          className="absolute inset-0 p-4 m-0 w-full h-full bg-transparent text-white caret-white resize-none border-none outline-none font-mono whitespace-pre-wrap break-words"
          style={{
            background: 'transparent',
            color: readOnly ? 'transparent' : 'white',
          }}
          spellCheck="false"
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          data-gramm="false"
        />
      </div>
    </div>
  );
};

export default CodeEditor;