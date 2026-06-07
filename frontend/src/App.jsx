import { useCallback, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Bug, Code2, LoaderCircle, Search, Sparkles } from "lucide-react";
import toast, { Toaster } from "react-hot-toast";
import CodeEditorPanel from "./components/CodeEditorPanel";
import ErrorPanel from "./components/ErrorPanel";
import OptimizedCodePanel from "./components/OptimizedCodePanel";
import { validateCode } from "./services/api";

const LANGUAGES = [
  "python",
  "javascript",
  "typescript",
  "java",
  "cpp",
  "go",
  "rust",
];

const DEFAULT_CODE = `def is_even(number):
    if number % 2 == 0
        return True
    return False`;

function App() {
  const [code, setCode] = useState(DEFAULT_CODE);
  const [language, setLanguage] = useState("python");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState([]);
  const [optimizedCode, setOptimizedCode] = useState("");

  const handleClear = useCallback(() => {
    setCode("");
    setErrors([]);
    setOptimizedCode("");
    toast("Editor cleared");
  }, []);

  const handleValidate = useCallback(async () => {
    if (!code.trim()) {
      toast.error("Please paste code before validating.");
      return;
    }

    setLoading(true);
    setErrors([]);
    setOptimizedCode("");

    try {
      const response = await validateCode({ code, language });
      setErrors(response.errors ?? []);
      setOptimizedCode(response.optimized_code ?? "");
      toast.success("Validation complete");
    } catch (error) {
      const message =
        error?.response?.data?.detail ||
        "Validation failed. Check backend server and API key.";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  }, [code, language]);

  const typingTitle = useMemo(() => "AI Code Validator", []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Toaster position="top-right" />

      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(56,189,248,0.2),transparent_35%),radial-gradient(circle_at_80%_20%,rgba(34,197,94,0.15),transparent_30%),radial-gradient(circle_at_50%_80%,rgba(239,68,68,0.12),transparent_40%)]" />

      <main className="relative mx-auto flex min-h-screen max-w-[1800px] flex-col gap-4 p-4 md:p-6">
        <motion.header
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel flex items-center justify-between rounded-2xl p-4"
        >
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-sky-500/20 p-2 text-sky-300">
              <Code2 size={20} />
            </div>
            <div>
              <h1 className="typing text-lg font-semibold md:text-xl">
                {typingTitle}
              </h1>
              <p className="text-xs text-slate-400 md:text-sm">
                Gemini 2.5 Flash + LangChain powered validation
              </p>
            </div>
          </div>
          <div className="hidden items-center gap-2 rounded-full border border-slate-700 bg-slate-900/70 px-3 py-1 text-xs text-slate-300 md:flex">
            {loading ? <LoaderCircle size={14} className="animate-spin" /> : <Sparkles size={14} />}
            {loading ? "Validating..." : "Ready"}
          </div>
        </motion.header>

        <section className="flex flex-1 gap-4">
          <aside className="glass-panel hidden w-14 flex-col items-center gap-3 rounded-2xl py-4 md:flex">
            <div className="rounded-lg bg-sky-500/20 p-2 text-sky-300">
              <Code2 size={18} />
            </div>
            <div className="rounded-lg bg-slate-800 p-2 text-slate-300">
              <Search size={18} />
            </div>
          </aside>

          <div className="grid flex-1 grid-cols-1 gap-4 xl:grid-cols-12">
            <div className="xl:col-span-8">
              <CodeEditorPanel
                code={code}
                setCode={setCode}
                language={language}
                setLanguage={setLanguage}
                supportedLanguages={LANGUAGES}
                onValidate={handleValidate}
                onClear={handleClear}
                loading={loading}
              />
            </div>

            <div className="xl:col-span-4">
              <ErrorPanel errors={errors} loading={loading} />
            </div>
          </div>
        </section>

        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel rounded-2xl p-4"
        >
          <div className="mb-3 flex items-center gap-2">
            <Bug size={16} className="text-emerald-300" />
            <h2 className="text-sm font-semibold text-emerald-300 md:text-base">
              Optimized Code
            </h2>
          </div>
          <OptimizedCodePanel code={optimizedCode} language={language} />
        </motion.section>
      </main>
    </div>
  );
}

export default App;
