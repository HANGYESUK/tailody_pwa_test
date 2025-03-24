import * as React from "react";
import type { SVGProps } from "react";
const SvgAirQuality = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    xmlnsXlink="http://www.w3.org/1999/xlink"
    fill="currentColor"
    viewBox="0 0 20 20"
    {...props}
  >
    <path fill="url(#airQuality_svg__a)" d="M0 0h20v20H0z" />
    <defs>
      <pattern
        id="airQuality_svg__a"
        width={1}
        height={1}
        patternContentUnits="objectBoundingBox"
      >
        <use xlinkHref="#airQuality_svg__b" transform="scale(.01042)" />
      </pattern>
      <image
        xlinkHref="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAAAXNSR0IArs4c6QAACAVJREFUeF7tnUuMFEUYx7+vd6ZDeKgHEwFfMYoafAAHITxF8SIYQWKCJIqJiVEPejBkmakO0up2NbsSE+WiRBMTo6AHwAd4AgWUoEZFEeMjPiIgoh6QBcIOM/05tfQSXHaqq2u6Z6Z3qq9T9VXV/9dVXVVd/R8EczVVAWxq6aZwMACafBMYAAZAkxVocvGmBxgATVagycWbHmAAJK8AY2wyACwEgFsBYBwAXBaWchAADgPAjkqlsrm7u/vr5EuPF3FY9YBisbgIET0AmKgow3dE5Pi+v1kxfeLJhgUA13WvKJVKbwDALE2Fdtm2fb/rur9r5tfOlnkAxWJxumVZG4lorLYKZzL+Q0T3+r6/o844sbJnGoDjODOIaBsAjIjV6tqJTyHiPM/zdicULzJMZgE4jnMlEX0KAJdEtjJegiO2bU9t1HCUWQCMsV11jPlRSHZyzsUMKvUrkwAcx7mHiDamqQ4iLvI87500yxCxMwmAMbZfYap5FADWAsDGUqn0k2isbdsTAGAxADwOABfJxCWi/b7v32gADFIgXGR9FSHePsuyFnied2CodI7jXB4EwRZEvEkWp7pYm5z2Yi1zPYAx5gLAKolwRxHx5lriD+QTEIhoHwBcKInlcs6fTrMXZA5AsVjchoi3S0R5lnP+lIpojLFnAGBlrbREtN33/XkqsXTTZA4AY+x7ALhO0uApnPO9KoIUCoUplmV9KUn7A+f8epVYummyCKAXAEbXanCpVBq9Zs2aEyqCLF++fJRt28claY9zzseoxNJNkzkAug0dKl9nZ+eYXC53TBLzGOdc9oyouzptDcAMQXXfP/UFiHoIA8A2zvkd9ZUiz922PSDcwv5GNg0lolW+74uZUmpXWwIQ4vf19b0ftRADgEmccwEptattAIQzHjF9XQQAT0QswKBltiIYY5Qa/hYOjIh3e573XtpVjOwBbQpgB+d8btrii/gGwPkqH0HEW6L2kpKCYwD8X8nWeyXZRkNQa76UbxMAOxDxgUYNO+d2urYegsRUEwCY7/vvJjWmx43TTgDErucBIuo/moiIm9NeZKnAiASgEsSk0VfAANDXLpGcBkAiMuoHMQD0tUskpwGQiIz6QQwAfe0SyWkAJCKjfhADQF+7RHJGAmiTrQiZmKcBQJwz/a16YHdvpVL5MAiC93t6esTxmLovA0BPwpOIuB4Ru7u6uvoP/upeBoCucmfynUbEF/L5/ErXdU/phDIAdFQblAcRxWnthTq7qQZAAgDCEIcqlcqCuMfZDYDkAIhIh8PXmYdUwxoAqkoppkPEL/L5/BzXdU+qZDEAVFSKn0b5G4VIAPHLHl45XNcdWS6Xx1UqlRmIuAQAFii0UByPn8A5Fy9/pJcBEKXQoN+LxeJMRNxwjgFIrQgvcc4fiwpvAEQpNMTvnZ2d43O5nPhIfMCFZagoJ8vl8tioFbMBoAFAZHEcZxYRiY/Fa16IeJ/neW9J02iWb7KdgbCFiOZLxFhXfQ48YgCkdLs4jvMgEb0mCb+Hcz7dAEgJQKFQuMayrJqbcUT0l+/7UjMR8wyoA47CV5Z9nHOplU4kgAa+DxAHpxL3dGOM9QmbiFo6x/msdXCM4QZgKI3q9nRjjP0NABfXAhAEwdWrV6/+RacjNGQIamAPkGmg7enGGBPz9am1ghPRMt/3X9cB0JCHcIsAEPqIDycWx7UTcxxnHRE9LBF4C+f8Lh0AjLGtAHCnJO/LnPNH65oFtRAA0Y7YH1AUCoWllmW9KRGh+jUqzfZ9/5M4EBzHmUNEUQZ/Szjnbw8nAP09IY6nW2hH8CcAjJQIcbBcLk/r6en5QwVCuBXxGQBcKkl/wrbtsa7ryrwoMvuNWCxPN8bYqwDwUIS4BxFxqed5H8vSVe1yZosX8hHiixCvcM5lQ19/Ma00DVW5+c6miePpViwWr0XEbwEgr1DIBwCwIQiC3eVyuX87OZfLjevo6JhJRGI7WjbmD4QvWZY1saur6+eo8iIBRAVI6vdwTp2ap5vjOM8R0fKk6hsRp5tzXlApq2UAnFvZNDzdXNcdUSqVPgKAaSrC1JFmT29v79y1a9eKBWDk1ZIARK3T8HRjjAkndfHwlO3jR4ome5iLNYfKm7CBGC0LQFQwyk5Gx9NtxYoVkzo6OrYoPETjghDbKAvifnfW0gDSMlQKe8KmBIejPcKPNM6dn4ke4Lru6FKpJDsE28s5vyDurSrSh88EBgBPAsAonRjiaCIAPG/btpva0cS4FWOMCQ+2mkZ3cXYf0wQw0K6wNwiby2URi7VzpRCnHtZblrVaZaop0zDxISirtpJixZzP5+dXtxduA4DJRHQVIvbbGxORMIP9teo1JOwwt1dX4lujVriqN27iABpprNoITzdVIXXTJQ6gunknbIWFvXCtS8lauFU83XSFVc2XOIBwmid1rhWezTJz7VbydFMVUjdd4gDC+buKvfy/APBiEASbyuXyjyKfbdst5+mmK6xqvlQAhH8nJebZqV2N8nRLrQFh4FQAhL1gZ/UhOTulBjTM0y2l+p8NmxqA8KXF5wAwPuFGNNTTLeG6nxcuNQCipOHwN1OZBiAqn/U/Wss8ANGAcE4vjn7M0WxQ0zzdNOurnC3VIWhwLRzHWRgEgYeIN6jUsBU83VTqWU+ahgIYqKhYrFmW1f93s4goHtIDL0haztOtHnFV8jYFgErF2iWNAdBk0gaAAdBkBZpcvOkBBkCTFWhy8aYHGABNVqDJxf8HoCxDjgYBzY4AAAAASUVORK5CYII="
        id="airQuality_svg__b"
        width={96}
        height={96}
        preserveAspectRatio="none"
      />
    </defs>
  </svg>
);
export default SvgAirQuality;
