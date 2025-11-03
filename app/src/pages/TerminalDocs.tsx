import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { TerminalPrompt } from "@/components/SecureTerminal";

const TerminalDocs = () => {
  const [isReady, setIsReady] = useState(() => typeof window !== "undefined" && Boolean(window.customElements?.get("rapi-doc")));
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || isReady) {
      return;
    }

    let cancelled = false;

    const scheduleReadyUpdate = typeof queueMicrotask === "function"
      ? queueMicrotask
      : (cb: () => void) => setTimeout(cb, 0);

    import("rapidoc/dist/rapidoc-min.js")
      .then(() => {
        if (cancelled) return;
        scheduleReadyUpdate(() => setIsReady(true));
      })
      .catch(() => {
        if (cancelled) return;
        scheduleReadyUpdate(() => setHasError(true));
      });

    return () => {
      cancelled = true;
    };
  }, [isReady]);

  const statusMessage = useMemo(() => {
    if (hasError) {
      return "Failed to load RapiDoc viewer. Please try refreshing the page.";
    }
    if (!isReady) {
      return "Booting up API console…";
    }
    return null;
  }, [hasError, isReady]);

  return (
    <div className="min-h-screen bg-slate-950 p-4 sm:p-8">
      <div className="mx-auto mb-4 max-w-5xl font-mono text-xs sm:text-sm">
        <TerminalPrompt
          user="sandbox"
          host="gitgud.qzz.io"
          path="~/swagger"
          command={(
            <Link
              to="/swagger"
              className="focus:outline-none focus:ring-2 focus:ring-terminal-magenta"
            >
              cd ..
            </Link>
          )}
        />
      </div>
      <div className="mx-auto max-w-5xl rounded-lg border-2 border-terminal-green bg-black p-4 shadow-lg">
        {statusMessage ? (
          <p className="font-mono text-sm text-terminal-cyan">{statusMessage}</p>
        ) : (
          <rapi-doc
            spec-url="/api/terminal/docs/json"
            render-style="read"
            nav-bg-color="#000000"
            bg-color="#000000"
            text-color="#d2ffd2"
            primary-color="#49ff49"
            regular-font="JetBrains Mono, ui-monospace, SFMono-Regular, SFMono, Menlo, Monaco, Consolas, Liberation Mono, Courier New, monospace"
            heading-font="JetBrains Mono, ui-monospace, SFMono-Regular, SFMono, Menlo, Monaco, Consolas, Liberation Mono, Courier New, monospace"
            monospace-font="JetBrains Mono, ui-monospace, SFMono-Regular, SFMono, Menlo, Monaco, Consolas, Liberation Mono, Courier New, monospace"
            show-header="false"
            theme="dark"
            allow-spec-url-load="false"
            allow-spec-file-load="false"
            show-components="true"
            allow-authentication="true"
            use-path-in-nav-bar="true"
            layout="row"
            style={{
              "--toggle-btn-color": "#49ff49",
              "--resp-area-border-color": "#1f8f1f",
              "--header-bg-color": "#000000",
              "--link-color": "#49ff49",
              "--nav-hover-color": "#0f5f0f",
            } as React.CSSProperties}
          />
        )}
      </div>
    </div>
  );
};

export default TerminalDocs;
