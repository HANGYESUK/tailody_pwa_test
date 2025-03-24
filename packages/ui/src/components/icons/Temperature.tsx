import * as React from "react";
import type { SVGProps } from "react";
const SvgTemperature = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    xmlnsXlink="http://www.w3.org/1999/xlink"
    fill="currentColor"
    viewBox="0 0 24 24"
    {...props}
  >
    <path fill="url(#temperature_svg__a)" d="M0 0h24v24H0z" />
    <defs>
      <pattern
        id="temperature_svg__a"
        width={1}
        height={1}
        patternContentUnits="objectBoundingBox"
      >
        <use xlinkHref="#temperature_svg__b" transform="scale(.01042)" />
      </pattern>
      <image
        xlinkHref="data:image/png;base64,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"
        id="temperature_svg__b"
        width={96}
        height={96}
        preserveAspectRatio="none"
      />
    </defs>
  </svg>
);
export default SvgTemperature;
