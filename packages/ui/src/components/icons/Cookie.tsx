import * as React from "react";
import type { SVGProps } from "react";
const SvgCookie = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="currentColor"
    viewBox="0 0 33 32"
    {...props}
  >
    <rect
      width={32}
      height={32}
      x={0.75}
      fill="#FEBC2F"
      fillOpacity={0.3}
      rx={5}
    />
    <path
      fill="#FEBC2F"
      d="M28.94 14.806c-2.149-.035-4.44-2.336-3.217-5.056-3.575 1.198-6.923-1.906-6.227-5.465C10.94 2.488 5 9.522 5 16.017 5 22.632 10.376 28 17 28c7.067 0 12.647-6.087 11.94-13.194M12.8 19.612a1.796 1.796 0 1 1 0-3.595 1.796 1.796 0 1 1 0 3.595m2.4-5.992a1.796 1.796 0 1 1 0-3.595 1.796 1.796 0 1 1 0 3.595m5.4 7.19c-.66 0-1.2-.54-1.2-1.198 0-.66.54-1.199 1.2-1.199s1.2.54 1.2 1.199-.54 1.198-1.2 1.198"
    />
  </svg>
);
export default SvgCookie;
