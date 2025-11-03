import { lazy, Suspense, type CSSProperties } from "react";
import "@scalar/api-reference-react/style.css";

const ScalarApiReference = lazy(async () => {
  const module = await import("@scalar/api-reference-react");
  return { default: module.ApiReference };
});

const scalarShellStyles: CSSProperties = {
  "--scalar-color-accent": "#49ff49",
  "--scalar-color-1": "#0f0f0f",
  "--scalar-color-2": "#151515",
  "--scalar-color-3": "#1f1f1f",
  "--scalar-color-text": "#d2ffd2",
  "--scalar-color-text-1": "#9de39d",
  "--scalar-color-stop": "#49ff49",
  "--scalar-border-radius": "0px",
  "--scalar-font": "JetBrains Mono, ui-monospace, SFMono-Regular, SFMono, Menlo, Monaco, Consolas, Liberation Mono, Courier New, monospace",
};

interface ScalarApiDocsProps {
  schemaUrl: string;
  fallbackMessage?: string;
}

const DEFAULT_FALLBACK = "Booting up API console…";

function ScalarApiDocs({ schemaUrl, fallbackMessage = DEFAULT_FALLBACK }: ScalarApiDocsProps) {
  return (
    <Suspense fallback={<p className="font-mono text-sm text-terminal-cyan">{fallbackMessage}</p>}>
      <div className="rounded-lg border border-terminal-green bg-black" style={scalarShellStyles}>
        <ScalarApiReference schema={{ url: schemaUrl }} />
      </div>
    </Suspense>
  );
}

export default ScalarApiDocs;
