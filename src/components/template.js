import { CompletionContext } from "@codemirror/autocomplete";

export const htmlTemplateCompletion = (context) => {
  const word = context.matchBefore(/\w*/);
  if (!word || (word.from === word.to && !context.explicit)) return null;

  if (!["html", "doctype"].includes(word.text.toLowerCase())) return null;

  return {
    from: word.from,
    options: [
      {
        label: "html:5",
        type: "snippet",
        detail: "Basic HTML5 Template",
        info: "Insert a standard HTML5 boilerplate.",
        apply: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Document</title>
  </head>
  <body>

  </body>
</html>`,
      },
    ],
  };
};
