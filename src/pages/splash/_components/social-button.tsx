import { cn } from "@/lib/utils"
import type { ComponentProps, ReactNode } from "react"

type SocialButtonProps = {
  icon: ReactNode
  label: string
} & ComponentProps<"button">

export const SocialButton = ({
  icon,
  label,
  className,
  type = "button",
  ...props
}: SocialButtonProps) => {
  return (
    <button
      type={type}
      className={cn(
        "flex h-12 min-w-[182px] w-[354px] items-center gap-4 rounded-xl px-10 py-[14px]",
        "border border-white/15 bg-white/5 backdrop-blur-md",
        "text-sm font-medium text-white",
        "transition-all duration-200 hover:bg-white/10",
        className
      )}
      {...props}
    >
      <span className="text-lg">{icon}</span>
      <span className="flex-1 text-center text-base leading-[140%] font-bold">
        {label}
      </span>
    </button>
  )
}
