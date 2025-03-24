import * as React from "react";
import type { SVGProps } from "react";
const SvgHumidity = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="currentColor"
    viewBox="0 0 16 20"
    {...props}
  >
    <path
      fill="#7A7A7A"
      d="M8 19.5q-3.325 0-5.662-2.3Q0 14.9 0 11.625q0-1.65.625-3.063A8.2 8.2 0 0 1 2.35 6.05L8 .5l5.65 5.55a8.2 8.2 0 0 1 1.725 2.512Q16 9.975 16 11.625q0 3.275-2.337 5.575T8 19.5M8 3.3 3.75 7.5a5.4 5.4 0 0 0-1.312 1.875Q2 10.425 2 11.625q0 2.425 1.75 4.15T8 17.5t4.25-1.725 1.75-4.15q0-1.2-.438-2.25A5.4 5.4 0 0 0 12.25 7.5z"
    />
  </svg>
);
export default SvgHumidity;
