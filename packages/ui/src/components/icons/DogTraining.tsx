import * as React from "react";
import type { SVGProps } from "react";
const SvgDogTraining = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    xmlnsXlink="http://www.w3.org/1999/xlink"
    fill="currentColor"
    viewBox="0 0 32 32"
    {...props}
  >
    <rect width={32} height={32} fill="#404040" fillOpacity={0.3} rx={5} />
    <path fill="url(#dog_training_svg__a)" d="M4 4h24v24H4z" />
    <defs>
      <pattern
        id="dog_training_svg__a"
        width={1}
        height={1}
        patternContentUnits="objectBoundingBox"
      >
        <use xlinkHref="#dog_training_svg__b" transform="scale(.01042)" />
      </pattern>
      <image
        xlinkHref="data:image/png;base64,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"
        id="dog_training_svg__b"
        width={96}
        height={96}
        preserveAspectRatio="none"
      />
    </defs>
  </svg>
);
export default SvgDogTraining;
