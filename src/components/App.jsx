import React, { useEffect, useState, useRef } from "react";
import Editor from "./Editor";
import useLocalStorage from "../hooks/useLocalStorage";

function App() {
  const [html, setHtml] = useLocalStorage("html", "");
  const [js, setJs] = useLocalStorage("css", "");
  const [css, setCss] = useLocalStorage("js", "");

  const [srcDoc, setSrcDoc] = useState("");
  const editorRef1 = useRef(null);
const editorRef2 = useRef(null);
const editorRef3 = useRef(null);

  useEffect(() => {
    const timeOut = setTimeout(() => {
      setSrcDoc(`
  <html>
    <body>${html}</body>
    <style>${css}</style>
    <script>${js}</script>
  </html>
`);
    }, 250);
    return () => clearTimeout(timeOut);
  }, [html, css, js]);

  useEffect(() => {
  const handleKeyDown = (e) => {
    if (e.ctrlKey && e.key === "1") {
      e.preventDefault();
      editorRef1.current?.view?.focus();
    }
    if (e.ctrlKey && e.key === "2") {
      e.preventDefault();
      editorRef2.current?.view?.focus();
    }
    if (e.ctrlKey && e.key === "3") {
      e.preventDefault();
      editorRef3.current?.view?.focus();
    }
  };

  window.addEventListener("keydown", handleKeyDown);
  return () => window.removeEventListener("keydown", handleKeyDown);
}, []);


  return (
    <>
      <div className="pane top-pane">
        <Editor
          language="html"
          displayName="HTML"
          value={html}
          onChangeFunc={setHtml}
           editorRef={editorRef1}
        />
        <Editor
          language="css"
          displayName="CSS"
          value={css}
          onChangeFunc={setCss}
           editorRef={editorRef2}
        />
        <Editor
          language="javascript"
          displayName="JS"
          value={js}
          onChangeFunc={setJs}
           editorRef={editorRef3}
        />
      </div>
      <div className="pane">
        <iframe
          srcDoc={srcDoc}
          title="output"
          sandbox="allow-scripts"
          frameBorder="0"
          width="100%"
          height="100%"
        />
      </div>
    </>
  );
}

export default App;
