import { lazy, Suspense, type ComponentType, type CSSProperties } from "react";
import "@scalar/api-reference-react/style.css";

type ScalarApiReferenceComponent = ComponentType<{ configuration?: Record<string, unknown> }>;
const ScalarApiReference = lazy<ScalarApiReferenceComponent>(async () => {
  const module = await import("@scalar/api-reference-react");
  const typedModule = module as { ApiReference?: ScalarApiReferenceComponent; default?: ScalarApiReferenceComponent };
  const Fallback: ScalarApiReferenceComponent = () => null;
  const Component = typedModule.ApiReference ?? typedModule.default ?? Fallback;
  return { default: Component };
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
        <ScalarApiReference configuration={{ spec: { url: schemaUrl }, layout: "modern", hideDownloadButton: true }} />
      </div>
    </Suspense>
  );
}

export default ScalarApiDocs;
