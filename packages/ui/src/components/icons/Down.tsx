import * as React from "react";
import type { SVGProps } from "react";
const SvgDown = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    {...props}
  >
    <path
      fill="currentColor"
      fillRule="evenodd"
      d="M2.086 9.594a1 1 0 0 1 1.32-.508L12 11.906l8.594-2.82a1 1 0 0 1 .812 1.828l-9 3a1 1 0 0 1-.812 0l-9-3a1 1 0 0 1-.508-1.32"
      clipRule="evenodd"
    />
  </svg>
);
export default SvgDown;
