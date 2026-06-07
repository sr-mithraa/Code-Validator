import Editor from "@monaco-editor/react";
import { Copy, Download } from "lucide-react";
import toast from "react-hot-toast";

function OptimizedCodePanel({ code, language }) {
  const content =
    code ||
    "// Optimized output appears here after validation.\n// The backend returns corrected and improved code.";

  const handleCopy = async () => {
    await navigator.clipboard.writeText(content);
    toast.success("Optimized code copied");
  };

  const handleDownload = () => {
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `optimized-code.${language || "txt"}`;
    anchor.click();
    URL.revokeObjectURL(url);
    toast.success("Download started");
  };

  return (
    <div>
      <div className="mb-3 flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-2 rounded-lg border border-emerald-500/50 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-300 transition hover:bg-emerald-500/20"
        >
          <Copy size={14} />
          Copy
        </button>
        <button
          type="button"
          onClick={handleDownload}
          className="inline-flex items-center gap-2 rounded-lg border border-emerald-500/50 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-300 transition hover:bg-emerald-500/20"
        >
          <Download size={14} />
          Download
        </button>
      </div>
      <div className="h-[260px] overflow-hidden rounded-xl border border-emerald-500/40 shadow-[0_0_25px_rgba(34,197,94,0.2)]">
        <Editor
          value={content}
          language={language || "plaintext"}
          theme="vs-dark"
          options={{
            readOnly: true,
            minimap: { enabled: false },
            fontSize: 13,
            automaticLayout: true,
            lineNumbers: "on",
            scrollBeyondLastLine: false,
          }}
        />
      </div>
    </div>
  );
}

export default OptimizedCodePanel;
