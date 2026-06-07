import Editor from "@monaco-editor/react";
import { motion } from "framer-motion";
import { Eraser, Play, LoaderCircle } from "lucide-react";

const monacoLanguageMap = {
  python: "python",
  javascript: "javascript",
  typescript: "typescript",
  java: "java",
  cpp: "cpp",
  go: "go",
  rust: "rust",
};

function CodeEditorPanel({
  code,
  setCode,
  language,
  setLanguage,
  supportedLanguages,
  onValidate,
  onClear,
  loading,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      className="glass-panel h-full rounded-2xl p-4"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-sm font-semibold text-slate-100 md:text-base">
          Source Code
        </h2>
        <div className="flex flex-wrap items-center gap-2">
          <select
            className="rounded-lg border border-slate-700 bg-slate-900/80 px-3 py-2 text-sm text-slate-200 outline-none transition focus:border-sky-500"
            value={language}
            onChange={(event) => setLanguage(event.target.value)}
          >
            {supportedLanguages.map((item) => (
              <option key={item} value={item}>
                {item.toUpperCase()}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={onValidate}
            disabled={loading}
            className="flex items-center gap-2 rounded-lg bg-sky-500 px-3 py-2 text-sm font-medium text-slate-950 transition hover:bg-sky-400 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? <LoaderCircle size={16} className="animate-spin" /> : <Play size={16} />}
            Validate
          </button>
          <button
            type="button"
            onClick={onClear}
            disabled={loading}
            className="flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-200 transition hover:border-slate-500 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Eraser size={16} />
            Clear
          </button>
        </div>
      </div>
      <div className="editor-container h-[45vh] overflow-hidden rounded-xl border border-slate-800 md:h-[52vh]">
        <Editor
          value={code}
          onChange={(value) => setCode(value ?? "")}
          language={monacoLanguageMap[language] ?? "plaintext"}
          theme="vs-dark"
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            automaticLayout: true,
            formatOnPaste: true,
            formatOnType: true,
            lineNumbers: "on",
            padding: { top: 12, bottom: 12 },
          }}
        />
      </div>
    </motion.div>
  );
}

export default CodeEditorPanel;
