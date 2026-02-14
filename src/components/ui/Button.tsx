import { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";
import { motion, MotionProps } from "framer-motion";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & MotionProps & {
    variant?: "primary" | "secondary" | "outline" | "ghost";
    size?: "sm" | "md" | "lg";
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = "primary", size = "md", ...props }, ref) => {
        const variantsStyle = {
            primary:
                "bg-studio-gold text-studio-black hover:bg-white hover:scale-105 border border-transparent shadow-[0_0_15px_rgba(212,175,55,0.3)]",
            secondary:
                "bg-studio-slate text-white hover:bg-studio-slate/80 border border-white/10 hover:border-studio-gold/50 hover:shadow-[0_0_10px_rgba(212,175,55,0.2)]",
            outline:
                "bg-transparent text-studio-gold border border-studio-gold hover:bg-studio-gold hover:text-studio-black",
            ghost: "bg-transparent text-gray-300 hover:text-white hover:bg-white/5",
        };

        const sizes = {
            sm: "px-4 py-2 text-sm",
            md: "px-6 py-3 text-base",
            lg: "px-8 py-4 text-lg font-bold tracking-wider",
        };

        return (
            <motion.button
                ref={ref}
                whileTap={{ scale: 0.95 }}
                className={cn(
                    "relative inline-flex items-center justify-center rounded-sm font-display transition-all duration-300 disabled:opacity-50 disabled:pointer-events-none",
                    variantsStyle[variant],
                    sizes[size],
                    className
                )}
                {...props}
            />
        );
    }
);
Button.displayName = "Button";

export { Button };
