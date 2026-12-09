export function Input({ className = '', ...props }) {
  return (
    <input
      className={`w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 ${className}`}
      {...props}
    />
  )
}