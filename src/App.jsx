import { useEffect, useRef, useState } from "react";

const defaultCode = `export default function App() {
  return (
    <div className="p-6 rounded-xl bg-white text-black shadow">
      <h1 className="text-xl font-bold">Hello World</h1>
      <p className="mt-2 text-gray-600">Paste transformed code to preview it.</p>
    </div>
  );
}`;

function cleanCode(rawCode) {
  return rawCode
    .replace(/^```jsx\s*/i, "")
    .replace(/^```javascript\s*/i, "")
    .replace(/^```js\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/```$/i, "")
    .replace(/^import.*$/gm, "")
    .trim();
}

function getIframeContent(userCode) {
  const appCode = cleanCode(userCode)
    .replace(/export default function App/, "function App")
    .replace(/export default /, "");

  console.log("=== APP CODE ===");
  console.log(appCode);

  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <script src="https://unpkg.com/react@18/umd/react.development.js"><\/script>
  <script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"><\/script>
  <script src="https://unpkg.com/@babel/standalone@7.24.7/babel.min.js"><\/script>
  <script src="https://cdn.tailwindcss.com"><\/script>
  <style>
    body {
      margin: 0;
      min-height: 100vh;
      padding: 24px;
      background: #f8fafc;
      font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    }
  </style>
</head>
<body>
  <div id="root"></div>

<script type="text/babel">
  try {
    ${appCode}

    ReactDOM.render(
      React.createElement(App),
      document.getElementById("root")
    );
  } catch (error) {
    document.getElementById("root").innerHTML =
      "<pre style='color:red; white-space:pre-wrap;'>" + error.stack + "</pre>";
  }
<\/script>
</body>
</html>`;
}

export default function MorphUI() {
  const [code, setCode] = useState(defaultCode);
  const iframeRef = useRef(null);

  useEffect(() => {
    if (iframeRef.current) {
      iframeRef.current.srcdoc = getIframeContent(code);
    }
  }, [code]);

  return (
    <div className="flex h-screen flex-col bg-zinc-950 text-white">
      <header className="flex h-16 shrink-0 items-center justify-between border-b border-zinc-800 px-6">
        <div>
          <h1 className="text-base font-semibold">MorphUI Preview</h1>
          <p className="text-xs text-zinc-400">
            Paste transformed React code and preview it live.
          </p>
        </div>
      </header>

      <main className="grid flex-1 grid-cols-2 gap-3 overflow-hidden p-3">
        <section className="flex flex-col overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900">
          <div className="shrink-0 border-b border-zinc-800 px-4 py-2.5 text-sm font-medium">
            Transformed React Code
          </div>

          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            spellCheck={false}
            className="w-full flex-1 resize-none bg-zinc-950 p-4 font-mono text-xs leading-relaxed text-zinc-200 outline-none"
          />
        </section>

        <section className="flex flex-col overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900">
          <div className="shrink-0 border-b border-zinc-800 px-4 py-2.5 text-sm font-medium">
            Live Preview
          </div>

          <iframe
            ref={iframeRef}
            className="w-full flex-1 border-none bg-white"
            title="MorphUI preview"
          />
        </section>
      </main>
    </div>
  );
}
