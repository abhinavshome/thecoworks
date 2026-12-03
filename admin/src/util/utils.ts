import { clsx } from "clsx"
import { twMerge } from "tailwind-merge"

/**
 * Utility function to merge Tailwind + conditional classNames.
 * Usage: cn("base-classes", condition && "conditional-class")
 */
export function cn(...inputs: any[]) {
  return twMerge(clsx(inputs))
}
