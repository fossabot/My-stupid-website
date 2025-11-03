import { Link } from "react-router-dom";
import { TerminalPrompt } from "@/components/SecureTerminal";
import ScalarApiDocs from "@/components/ScalarApiDocs";

const TerminalDocs = () => {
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
        <ScalarApiDocs schemaUrl="/api/terminal/docs/json" />
      </div>
    </div>
  );
};

export default TerminalDocs;
