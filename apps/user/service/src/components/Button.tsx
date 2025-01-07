"use client";

import { Button } from "@repo/ui";

export default function ButtonWrapper() {
  return (
    <div>
      <Button variant={"outline"} onClick={() => console.log("click")}>
        Click me
      </Button>
      <Button variant={"outline"} onClick={() => console.log("click")}>
        Click me2
      </Button>
    </div>
  );
}
