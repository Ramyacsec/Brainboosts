import React, { useRef, useEffect } from 'react';

const PreviewPane = ({ code, language }) => {
  const iframeRef = useRef(null);

  useEffect(() => {
    if (language === 'html' && iframeRef.current) {
      const iframe = iframeRef.current;
      const doc = iframe.contentDocument || iframe.contentWindow.document;
      
      doc.open();
      doc.write(code);
      doc.close();
    }
  }, [code, language]);

  const renderPreview = () => {
    switch (language) {
      case 'html':
        return (
          <iframe
            ref={iframeRef}
            className="w-full h-full border-none"
            title="HTML Preview"
            sandbox="allow-scripts"
          />
        );
      
      case 'css':
        return (
          <div className="p-4 bg-white">
            <div className="mb-4">
              <h3 className="text-lg font-semibold mb-2">CSS Preview</h3>
              <div className="text-sm text-gray-600 mb-4">
                Apply this CSS to see the styling effects:
              </div>
            </div>
            <style dangerouslySetInnerHTML={{ __html: code }} />
            <div className="space-y-4">
              <div className="container">
                <h1>Styled Heading</h1>
                <p>This is a sample paragraph to demonstrate your CSS styling.</p>
                <button className="button">Sample Button</button>
              </div>
            </div>
          </div>
        );
      
      case 'javascript':
        return (
          <div className="p-4 bg-gray-100 dark:bg-gray-800">
            <div className="mb-4">
              <h3 className="text-lg font-semibold mb-2">JavaScript Console</h3>
              <div className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                JavaScript code execution results would appear here in a real environment.
              </div>
            </div>
            <div className="bg-black text-green-400 p-4 rounded font-mono text-sm">
              <div>$ node script.js</div>
              <div className="text-white mt-2">
                // Your JavaScript code is ready to run!
                <br />
                // Check the browser console for actual output.
              </div>
            </div>
          </div>
        );
      
      default:
        return (
          <div className="p-4 text-center text-gray-500">
            <div className="text-lg mb-2">👨‍💻</div>
            <div>Preview not available for {language}</div>
            <div className="text-sm mt-2">
              The code editor is ready for your {language} code!
            </div>
          </div>
        );
    }
  };

  return (
    <div className="w-full h-full bg-white dark:bg-gray-900 rounded-lg border border-gray-300 dark:border-gray-600 overflow-hidden">
      {renderPreview()}
    </div>
  );
};

export default PreviewPane;