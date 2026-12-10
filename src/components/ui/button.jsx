import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cn } from "@/lib/utils";

const buttonStyles = {
  default: "border-transparent bg-blue-600 text-white hover:bg-blue-700",
  outline: "border-slate-300 bg-white text-slate-800 hover:bg-slate-100",
};

function Button({ className, variant = "default", ...props }) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(
        "inline-flex h-12 items-center justify-center gap-2 rounded-lg border px-4 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600/50 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4",
        buttonStyles[variant],
        className,
      )}
      {...props}
    />
  );
}

export { Button };

