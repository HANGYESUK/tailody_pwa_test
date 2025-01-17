import * as React from "react";
import type { SVGProps } from "react";
const SvgInfo = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    {...props}
  >
    <path
      fill="currentColor"
      d="M11.002 10.98a1 1 0 1 1 2 0v6a1 1 0 0 1-2 0zm1-4.929a1 1 0 1 0 0 2 1 1 0 0 0 0-2"
    />
    <path
      fill="currentColor"
      fillRule="evenodd"
      d="M12.002 2c-5.523 0-10 4.477-10 10s4.477 10 10 10 10-4.477 10-10-4.477-10-10-10m-8 10a8 8 0 1 0 16 0 8 8 0 0 0-16 0"
      clipRule="evenodd"
    />
  </svg>
);
export default SvgInfo;
