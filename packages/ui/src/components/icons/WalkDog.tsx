import * as React from "react";
import type { SVGProps } from "react";
const SvgWalkDog = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    xmlnsXlink="http://www.w3.org/1999/xlink"
    fill="currentColor"
    viewBox="0 0 33 32"
    {...props}
  >
    <rect
      width={32}
      height={32}
      x={0.75}
      fill="#27C840"
      fillOpacity={0.3}
      rx={5}
    />
    <path fill="url(#walk_dog_svg__a)" d="M5 4h24v24H5z" />
    <defs>
      <pattern
        id="walk_dog_svg__a"
        width={1}
        height={1}
        patternContentUnits="objectBoundingBox"
      >
        <use
          xlinkHref="#walk_dog_svg__b"
          transform="matrix(.01042 0 0 .01042 -.003 0)"
        />
      </pattern>
      <image
        xlinkHref="data:image/png;base64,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"
        id="walk_dog_svg__b"
        width={96}
        height={96}
        preserveAspectRatio="none"
      />
    </defs>
  </svg>
);
export default SvgWalkDog;
