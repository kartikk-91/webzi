import * as React from "react";
import { cn } from "@/lib/utils";

function Input({ className, type = "text", ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "bg-transparent border-none focus:outline-none focus:ring-0 text-white placeholder:text-[#888] px-3 py-2 text-[16px] w-full",
        className
      )}
      {...props}
    />
  );
}

export { Input };
