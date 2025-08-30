import * as React from "react"
import * as CheckboxPrimitive from "@radix-ui/react-checkbox"
import { CheckIcon } from "@radix-ui/react-icons"

import { cn } from "@/lib/utils"

const Checkbox = React.forwardRef(({ className, ...props }, ref) => (
  <CheckboxPrimitive.Root
    ref={ref}
    className={cn(
      // Default: black border, white bg; Checked: white bg, white border, black check
      "peer h-4 w-4 shrink-0 rounded-sm border border-black bg-white shadow transition-colors " +
      "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring " +
      "disabled:cursor-not-allowed disabled:opacity-50 " +
      "data-[state=checked]:bg-black data-[state=checked]:border-black data-[state=checked]:text-white",
      className
    )}
    {...props}>
    <CheckboxPrimitive.Indicator className={cn("flex items-center justify-center text-current")}>
      <CheckIcon className="h-4 w-4" />
    </CheckboxPrimitive.Indicator>
  </CheckboxPrimitive.Root>
))
Checkbox.displayName = CheckboxPrimitive.Root.displayName

export { Checkbox }
// filepath: c:\Users\hp\OneDrive\Desktop\LMS\client\src\components\ui\checkbox.jsx