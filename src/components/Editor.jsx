import React, { useState } from "react";
import CodeMirror from "@uiw/react-codemirror";
import { javascript } from "@codemirror/lang-javascript";
import { html } from "@codemirror/lang-html";
import { css } from "@codemirror/lang-css";
import { EditorView } from "@codemirror/view";
import { lintGutter } from "@codemirror/lint";
import { lineNumbers } from "@codemirror/view";
import { oneDark } from "@codemirror/theme-one-dark";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCompressAlt, faExpandAlt } from "@fortawesome/free-solid-svg-icons";
import { githubLight, githubDark } from "@uiw/codemirror-theme-github";

const extensionsMap = {
  javascript: javascript(),
  html: html(),
  css: css(),
};

function Editor({ displayName, language, value, onChangeFunc }) {
  const [open, setOpen] = useState(true);
  const handleChange = (value) => {
    onChangeFunc(value);
  };

  return (
    <div className={`editor-container ${open ? "" : `collapsed`}`}>
      <div className="editor-title">
        {displayName}
        <button
          type="button"
          className="expand-collapse-btn"
          onClick={() => setOpen((prev) => !prev)}
        >
          <FontAwesomeIcon icon={open ? faCompressAlt : faExpandAlt} />
        </button>
        <button>dl</button>
      </div>
      <CodeMirror
        onChange={handleChange}
        value={value}
        className="code-mirror-wrapper"
        extensions={[
          EditorView.lineWrapping,
          lintGutter(),
          extensionsMap[language],
          lineNumbers(),
        ]}
        theme={oneDark}
      />
    </div>
  );
}

export default Editor;
