import * as React from "react";
import type { SVGProps } from "react";
const SvgDogAction = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    xmlnsXlink="http://www.w3.org/1999/xlink"
    fill="none"
    viewBox="0 0 20 20"
    {...props}
  >
    <path fill="url(#dog_action_svg__a)" fillOpacity={0.7} d="M0 0h20v20H0z" />
    <defs>
      <pattern
        id="dog_action_svg__a"
        width={1}
        height={1}
        patternContentUnits="objectBoundingBox"
      >
        <use xlinkHref="#dog_action_svg__b" transform="scale(.01042)" />
      </pattern>
      <image
        xlinkHref="data:image/png;base64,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"
        id="dog_action_svg__b"
        width={96}
        height={96}
        preserveAspectRatio="none"
      />
    </defs>
  </svg>
);
export default SvgDogAction;
