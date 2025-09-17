import * as React from "react";
import type { SVGProps } from "react";
const SvgRest = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    xmlnsXlink="http://www.w3.org/1999/xlink"
    fill="currentColor"
    viewBox="0 0 32 32"
    {...props}
  >
    <rect width={32} height={32} fill="#08F" fillOpacity={0.3} rx={5} />
    <path fill="url(#rest_svg__a)" d="M4 4h24v24H4z" />
    <defs>
      <pattern
        id="rest_svg__a"
        width={1}
        height={1}
        patternContentUnits="objectBoundingBox"
      >
        <use xlinkHref="#rest_svg__b" transform="scale(.01042)" />
      </pattern>
      <image
        xlinkHref="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAACXBIWXMAAAsTAAALEwEAmpwYAAACvUlEQVR4nO2aTWtTQRSGjxY//oALly7cWAUX/iTpTxBcZWOY0xZDQ6PSv9ClgiB+4Mq1kPY/uHBVBT9oeeXeFKS3ScjcmdxzZ+Z94N0l5Jx52jmnuRUhhBBCCCGEEHIRBbxCIkMBSQk4sy63dAE71uWWwRC3RPGtcfjHMsBN69LKwOHNhcN3+CvbeGRdVhk4PJ5z9Ty1LqsMdnFHHE4ah/9FDrFhXVr+a+QAV8Xhc+Pq+SnbuNtpP8UKUDy59FqHrU57KXaPVzwQh9+Nw38rwJXO+ylujx/jhii+Nl73XZ7hdj8ayH2PV6jtVxE5ClC8bvTxR3bwcO5rHU4pwHKPjzXEW5OTgN0WezwFRCLZPT4XAZrqHp+DAMWmKH41an+Xxh6fuoCx9R5fugC13uNDSa7gvu3xoSRXcN/WyFCSK7gBBZAwKMAYCjCGAhIXMHuaNBaHo/q7l1mORLEnQ9zvpIciBcz+An1ZP+Zb9F5X7+gTGeB6pz1lL6A6fIdPHuvfR0qIKUDxynv/dtjvvLcsBVR3/rJrZ/l1tOk9U3w/J3bWPtP8BewFNDQKmin2OROHF3GvU38BxwENTCPNFOtEnGm+Ai4/c109DifRZop9JnkI0JYzxTqrzrTeX0EaNFOsM0p/CGuQUOtMuxdQrWK+T6H0/Fd2iHtRrzTrLJppaxUwe8+kRbHjVp/f95gIqFYwhw8ehb6XA1yjgFgC/kvYX3odOZzWP/mLDp8ConwdXf1T1KgeSIof55mKw/O5dz4FZHYASgFlJxjrBjTxUAAooOgEY92AJh4KAAUUnWCsG9DEQwGggKITjHUDmngoABRQdIKxbkATDwWAAopOMNYNaOKhAFBA0QnGugFNPBQACig6wVg3oIln7QJKRynAFgowhgKMoQBjKMAYCjCGAozh+RBCCCGEEEIIIYQQWY1/hIshO6VgeHoAAAAASUVORK5CYII="
        id="rest_svg__b"
        width={96}
        height={96}
        preserveAspectRatio="none"
      />
    </defs>
  </svg>
);
export default SvgRest;
