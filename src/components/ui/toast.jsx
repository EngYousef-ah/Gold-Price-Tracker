import * as React from "react"
import { Toast as ToastPrimitive } from "@base-ui/react/toast"
import { cn } from "cn"

import { Button } from "@/components/ui/button"
import { XIcon, CircleCheckIcon, InfoIcon, TriangleAlertIcon, OctagonXIcon, Loader2Icon } from "lucide-react"

const toast = ToastPrimitive.createToastManager()

function ToastProvider({
  ...props
}) {
  return <ToastPrimitive.Provider {...props} />
}

function ToastPortal({
  ...props
}) {
  return <ToastPrimitive.Portal data-slot="toast-portal" {...props} />
}

function ToastViewport({
  className,
  ...props
}) {
  return (
    <ToastPrimitive.Viewport
      data-slot="toast-viewport"
      className={cn(
        "pointer-events-none fixed top-4 right-4 z-[9999] flex w-full max-w-sm flex-col gap-2.5 px-4 sm:px-0 outline-none",
        className
      )}
      {...props}
    />
  )
}

function Toast({
  className,
  ...props
}) {
  return (
    <ToastPrimitive.Root
      data-slot="toast"
      className={cn(
        "group/toast pointer-events-auto relative w-full overflow-hidden rounded-2xl border border-[#e8cb3a]/50 bg-gray-900 text-gray-100 shadow-2xl transition-all duration-300 ease-out select-none outline-none",
        "data-[type=success]:border-[#e8cb3a]/60",
        "data-[type=error]:border-rose-500/60",
        "data-[type=warning]:border-[#e8cb3a]/70",
        "data-[type=info]:border-[#e8cb3a]/50",
        "data-starting-style:-translate-y-3 data-starting-style:opacity-0",
        "data-ending-style:-translate-y-3 data-ending-style:opacity-0 data-ending-style:pointer-events-none",
        className
      )}
      {...props}
    />
  )
}

function ToastContent({
  className,
  ...props
}) {
  return (
    <ToastPrimitive.Content
      data-slot="toast-content"
      dir="ltr"
      className={cn(
        "flex items-center gap-3 border-t-4 border-t-[#e8cb3a] p-4 text-left transition-opacity duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] data-expanded:opacity-100",
        className
      )}
      {...props}
    />
  )
}

function ToastTitle({
  className,
  ...props
}) {
  return (
    <ToastPrimitive.Title
      data-slot="toast-title"
      className={cn("text-sm font-semibold text-[#e8cb3a]", className)}
      {...props}
    />
  )
}

function ToastDescription({
  className,
  ...props
}) {
  return (
    <ToastPrimitive.Description
      data-slot="toast-description"
      className={cn("text-sm text-gray-200", className)}
      {...props}
    />
  )
}

function ToastAction({
  className,
  render = <Button variant="outline" size="sm" />,
  ...props
}) {
  return (
    <ToastPrimitive.Action
      data-slot="toast-action"
      render={render}
      className={cn("shrink-0", className)}
      {...props}
    />
  )
}

function ToastClose({
  className,
  children,
  render = <Button variant="ghost" size="icon-sm" />,
  ...props
}) {
  return (
    <ToastPrimitive.Close
      data-slot="toast-close"
      aria-label="Close toast"
      render={render}
      className={cn(
        "relative shrink-0 text-muted-foreground after:absolute after:-inset-2 after:content-[''] hover:text-foreground",
        className
      )}
      {...props}
    >
      {children ?? (
        <XIcon aria-hidden="true" />
      )}
    </ToastPrimitive.Close>
  )
}

function ToastIcon({
  type
}) {
  let icon = null

  if (type === "success") {
    icon = (
      <CircleCheckIcon color="#e8cb3a" aria-hidden="true" />
    )
  }

  if (type === "info") {
    icon = (
      <InfoIcon color="#e8cb3a" aria-hidden="true" />
    )
  }

  if (type === "warning") {
    icon = (
      <TriangleAlertIcon color="#e8cb3a" aria-hidden="true" />
    )
  }

  if (type === "error") {
    icon = (
      <OctagonXIcon className="text-rose-400" aria-hidden="true" />
    )
  }

  if (type === "loading") {
    icon = (
      <Loader2Icon color="#e8cb3a" className="animate-spin" aria-hidden="true" />
    )
  }

  if (!icon) {
    return null
  }

  return (
    <span
      data-slot="toast-icon"
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#e8cb3a]/30 bg-gray-800 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4"
    >
      {icon}
    </span>
  )
}

function ToastList() {
  const { toasts } = ToastPrimitive.useToastManager()

  return toasts.map((toastItem) => (
    <Toast key={toastItem.id} toast={toastItem}>
      <ToastContent>
        <ToastIcon type={toastItem.type} />
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <ToastTitle />
          <ToastDescription />
        </div>
        <ToastAction />
        <ToastClose />
      </ToastContent>
    </Toast>
  ))
}

function Toaster({
  children,
  toastManager = toast,
  timeout = 3000,
  ...props
}) {
  return (
    <ToastProvider toastManager={toastManager} timeout={timeout} {...props}>
      {children}
      <ToastPortal>
        <ToastViewport>
          <ToastList />
        </ToastViewport>
      </ToastPortal>
    </ToastProvider>
  )
}

const createToastManager = ToastPrimitive.createToastManager
const useToastManager = ToastPrimitive.useToastManager

export {
  Toaster,
  Toast,
  ToastAction,
  ToastClose,
  ToastContent,
  ToastDescription,
  ToastPortal,
  ToastProvider,
  ToastTitle,
  ToastViewport,
  createToastManager,
  toast,
  useToastManager,
}