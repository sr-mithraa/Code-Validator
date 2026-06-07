import { motion } from "framer-motion";
import { AlertOctagon, AlertTriangle, CircleAlert, Info } from "lucide-react";

const severityConfig = {
  low: { icon: Info, tone: "text-sky-300", badge: "bg-sky-500/20 text-sky-300" },
  medium: {
    icon: AlertTriangle,
    tone: "text-yellow-300",
    badge: "bg-yellow-500/20 text-yellow-300",
  },
  high: { icon: CircleAlert, tone: "text-orange-300", badge: "bg-orange-500/20 text-orange-300" },
  critical: {
    icon: AlertOctagon,
    tone: "text-red-300",
    badge: "bg-red-500/20 text-red-300",
  },
};

function ErrorPanel({ errors, loading }) {
  return (
    <motion.aside
      initial={{ opacity: 0, x: 10 }}
      animate={{ opacity: 1, x: 0 }}
      className="glass-panel h-full rounded-2xl p-4"
    >
      <h2 className="mb-3 text-sm font-semibold md:text-base">Validation Errors</h2>

      {loading && (
        <div className="space-y-3">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="h-24 animate-pulse rounded-xl border border-slate-700 bg-slate-800/70"
            />
          ))}
        </div>
      )}

      {!loading && errors.length === 0 && (
        <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-4 text-sm text-slate-400">
          No issues yet. Run validation to see syntax, logic, security, and performance findings.
        </div>
      )}

      {!loading && errors.length > 0 && (
        <div className="max-h-[53vh] space-y-3 overflow-y-auto pr-1">
          {errors.map((error, index) => {
            const severity = (error.severity || "low").toLowerCase();
            const config = severityConfig[severity] || severityConfig.low;
            const SeverityIcon = config.icon;

            return (
              <motion.div
                key={`${error.error_type}-${index}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`rounded-xl border border-red-500 bg-red-500/10 p-4 transition hover:scale-[1.01] ${
                  severity === "critical" ? "shadow-[0_0_18px_rgba(239,68,68,0.45)]" : ""
                }`}
              >
                <div className="mb-2 flex items-center justify-between gap-2">
                  <h3 className="font-bold text-red-400">{error.error_type || "Validation Error"}</h3>
                  <span className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs ${config.badge}`}>
                    <SeverityIcon size={12} className={config.tone} />
                    {error.severity || "Low"}
                  </span>
                </div>

                <p className="mb-2 text-red-300">{error.error_message || "No error message provided."}</p>
                <p className="text-xs text-slate-300">Line: {error.line_number ?? "-"}</p>
                <p className="mt-2 text-sm text-yellow-300">
                  Suggested Fix: {error.suggested_fix || "No suggested fix provided."}
                </p>
              </motion.div>
            );
          })}
        </div>
      )}
    </motion.aside>
  );
}

export default ErrorPanel;
