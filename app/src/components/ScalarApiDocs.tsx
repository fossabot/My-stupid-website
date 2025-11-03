import { type CSSProperties } from "react";
import { ApiReference } from "@scalar/api-reference-react";
import "@scalar/api-reference-react/style.css";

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
}

function ScalarApiDocs({ schemaUrl }: ScalarApiDocsProps) {
  return (
    <div className="rounded-lg border border-terminal-green bg-black" style={scalarShellStyles}>
      <ApiReference configuration={{ spec: { url: schemaUrl }, layout: "modern", hideDownloadButton: true }} />
    </div>
  );
}

export default ScalarApiDocs;
