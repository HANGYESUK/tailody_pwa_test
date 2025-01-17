import * as React from "react";
import type { SVGProps } from "react";
const SvgXCircle = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    {...props}
  >
    <path
      fill="currentColor"
      fillRule="evenodd"
      d="M12 4.292a7.708 7.708 0 1 0 0 15.416 7.708 7.708 0 0 0 0-15.416M3.042 12a8.958 8.958 0 1 1 17.917 0 8.958 8.958 0 0 1-17.917 0m11.9-2.942a.625.625 0 0 1 0 .884L12.884 12l2.058 2.058a.625.625 0 1 1-.884.884L12 12.884l-2.058 2.058a.625.625 0 1 1-.884-.884L11.117 12 9.058 9.942a.625.625 0 0 1 .884-.884L12 11.116l2.058-2.058a.625.625 0 0 1 .884 0"
      clipRule="evenodd"
    />
  </svg>
);
export default SvgXCircle;
