import * as React from "react"
import { cn } from "@/src/lib/utils"

export interface ToastProps {
  id?: string
  title?: string
  description?: string
  variant?: "default" | "destructive" | "success"
  duration?: number
  onClose?: () => void
  className?: string
}

const Toast = React.forwardRef<HTMLDivElement, ToastProps>(
  ({ className, title, description, variant = "default", onClose, ...props }, ref) => {
    const [isVisible, setIsVisible] = React.useState(true)

    React.useEffect(() => {
      if (onClose) {
        const timer = setTimeout(() => {
          setIsVisible(false)
          setTimeout(onClose, 300) // Allow fade out animation
        }, 5000)

        return () => clearTimeout(timer)
      }
    }, [onClose])

    if (!isVisible) return null

    return (
      <div
        ref={ref}
        className={cn(
          "fixed top-4 right-4 z-[9999] max-w-sm w-full bg-background border rounded-lg shadow-lg p-4 transition-all duration-300",
          {
            "border-red-500 bg-red-50 dark:bg-red-950/20": variant === "destructive",
            "border-green-500 bg-green-50 dark:bg-green-950/20": variant === "success",
            "border-border bg-background": variant === "default",
          },
          className
        )}
        {...props}
      >
        <div className="flex items-start gap-3">
          <div className="flex-1">
            {title && (
              <div className={cn(
                "font-semibold text-sm",
                {
                  "text-red-700 dark:text-red-300": variant === "destructive",
                  "text-green-700 dark:text-green-300": variant === "success",
                  "text-foreground": variant === "default",
                }
              )}>
                {title}
              </div>
            )}
            {description && (
              <div className={cn(
                "text-sm mt-1",
                {
                  "text-red-600 dark:text-red-400": variant === "destructive",
                  "text-green-600 dark:text-green-400": variant === "success",
                  "text-muted-foreground": variant === "default",
                }
              )}>
                {description}
              </div>
            )}
          </div>
          {onClose && (
            <button
              onClick={() => {
                setIsVisible(false)
                setTimeout(onClose, 300)
              }}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>
      </div>
    )
  }
)
Toast.displayName = "Toast"

export { Toast }
