/// <reference types="vite/client" />

import type React from "react";

declare namespace JSX {
  interface IntrinsicElements {
    "rapi-doc": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>;
  }
}
