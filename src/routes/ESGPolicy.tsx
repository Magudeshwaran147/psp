
import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
} from "framer-motion";
import {
  X,
  FileText,
  Download,
  ExternalLink,
  ChevronDown,
  ChevronRight,
} from "lucide-react";

interface PolicyDocument {
  name: string;
  pdf: string;
}

const policyDocuments: PolicyDocument[] = [
  {
    name: "Test",
    pdf: "/pdfs/test.pdf",
  },
  {
    name: "Quality Policy",
    pdf: "/pdfs/quality-policy.pdf",
  },
  {
    name: "Health and Safety Policy",
    pdf: "/pdfs/health-safety-policy.pdf",
  },
  {
    name: "CSR Policy",
    pdf: "/pdfs/csr-policy.pdf",
  },
];

export function ESGPolicy() {
  const [showPolicies, setShowPolicies] = useState(false);
  const [selectedPolicy, setSelectedPolicy] =
    useState<PolicyDocument | null>(null);

  const policiesRef = useRef<HTMLDivElement>(null);

  // Close only the Policies submenu when clicking outside it.
  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        policiesRef.current &&
        !policiesRef.current.contains(event.target as Node)
      ) {
        setShowPolicies(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  // Close PDF modal or submenu using Escape.
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (selectedPolicy) {
          setSelectedPolicy(null);
        } else {
          setShowPolicies(false);
        }
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [selectedPolicy]);

  return (
    <>
      {/* POLICIES MENU */}
      <div ref={policiesRef} className="relative w-full">
        <button
          type="button"
          onClick={() => setShowPolicies((prev) => !prev)}
          aria-expanded={showPolicies}
          //className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-blue-600"
          className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-medium text-foreground transition-colors hover:bg-muted hover:text-primary"
        >
          <span className="flex items-center gap-2">
            <FileText size={16} />
            Policies
          </span>

          <motion.span
            animate={{ rotate: showPolicies ? 180 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <ChevronDown size={16} />
          </motion.span>
        </button>

        {/* POLICY SUBMENU */}
        <AnimatePresence initial={false}>
          {showPolicies && (
            <motion.div
              initial={{ opacity: 0, height: 0, y: -5 }}
              animate={{ opacity: 1, height: "auto", y: 0 }}
              exit={{ opacity: 0, height: 0, y: -5 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              //className="overflow-hidden border-t border-slate-100 bg-slate-50"
              className="overflow-hidden border-t border-border bg-card"
            >
              <div className="py-2">
                {policyDocuments.map((policy, index) => (
                  <motion.button
                    key={policy.name}
                    type="button"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.2,
                      delay: index * 0.05,
                    }}
                    onClick={() => setSelectedPolicy(policy)}
                    //className="flex w-full items-center justify-between gap-3 px-5 py-3 text-left text-sm text-slate-600 transition-colors hover:bg-blue-50 hover:text-blue-600"
                    className="flex w-full items-center justify-between gap-3 px-5 py-3 text-left text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-primary"
                  >
                    <span className="flex items-center gap-2">
                      <FileText
                        size={15}
                        //className="shrink-0 text-blue-500"
                        className="shrink-0 text-primary"
                      />
                      {policy.name}
                    </span>

                    <ChevronRight
                      size={15}
                      className="shrink-0"
                    />
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* PDF PREVIEW MODAL */}
      <AnimatePresence>
        {selectedPolicy && (
          <motion.div
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-950/60 p-3 backdrop-blur-sm sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onMouseDown={() => setSelectedPolicy(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={selectedPolicy.name}
              initial={{ opacity: 0, scale: 0.94, y: 25 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 25 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              onMouseDown={(event) => event.stopPropagation()}
              className="flex h-[85vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl bg-white shadow-2xl"
            >
              {/* MODAL HEADER */}
              <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-4 py-3 sm:px-6">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                    <FileText size={20} />
                  </div>

                  <div className="min-w-0">
                    <h2 className="truncate text-sm font-semibold text-slate-800 sm:text-base">
                      {selectedPolicy.name}
                    </h2>
                    <p className="text-xs text-slate-500">
                      ESG Policy Document
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <a
                    href={selectedPolicy.pdf}
                    download
                    className="flex items-center gap-2 rounded-md bg-blue-600 px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-blue-700 sm:text-sm"
                  >
                    <Download size={15} />
                    <span className="hidden sm:inline">Download</span>
                  </a>

                  <a
                    href={selectedPolicy.pdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-9 w-9 items-center justify-center rounded-md border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100"
                    aria-label="Open PDF in new tab"
                  >
                    <ExternalLink size={17} />
                  </a>

                  <button
                    type="button"
                    onClick={() => setSelectedPolicy(null)}
                    className="flex h-9 w-9 items-center justify-center rounded-md border border-slate-200 text-slate-600 transition-colors hover:bg-red-50 hover:text-red-600"
                    aria-label="Close PDF preview"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>

              {/* PDF CONTENT */}
              <div className="min-h-0 flex-1 bg-slate-100">
                <iframe
                  key={selectedPolicy.pdf}
                  src={selectedPolicy.pdf}
                  title={selectedPolicy.name}
                  className="h-full w-full border-0"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default ESGPolicy;
