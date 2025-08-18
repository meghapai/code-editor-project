import React, { useEffect, useState } from "react";
import Editor from "./Editor";
import useLocalStorage from "../hooks/useLocalStorage";

function App() {
  const [html, setHtml] = useLocalStorage("html", "");
  const [js, setJs] = useLocalStorage("css", "");
  const [css, setCss] = useLocalStorage("js", "");

  const [srcDoc, setSrcDoc] = useState("");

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
    const handler = (e) => {
      // Detect Cmd+S / Ctrl+S
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "s") {
        e.preventDefault(); // Stop browser save dialog
        console.log("✅ Global Save Triggered");

        // Place your actual save logic here
      }
    };

    // Add to document instead of window
    document.addEventListener("keydown", handler, true); // Capture phase

    return () => {
      document.removeEventListener("keydown", handler, true);
    };
  }, []);

  return (
    <>
      <div className="pane top-pane">
        <Editor
          language="html"
          displayName="HTML"
          value={html}
          onChangeFunc={setHtml}
        />
        <Editor
          language="css"
          displayName="CSS"
          value={css}
          onChangeFunc={setCss}
        />
        <Editor
          language="javascript"
          displayName="JS"
          value={js}
          onChangeFunc={setJs}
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
