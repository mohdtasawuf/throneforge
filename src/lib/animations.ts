export const fadeIn = (direction: "up" | "down" | "left" | "right", delay: number = 0) => {
    return {
        hidden: {
            y: direction === "up" ? 40 : direction === "down" ? -40 : 0,
            x: direction === "left" ? 40 : direction === "right" ? -40 : 0,
            opacity: 0,
        },
        show: {
            y: 0,
            x: 0,
            opacity: 1,
            transition: {
                type: "spring",
                duration: 1.25,
                delay: delay,
                ease: [0.25, 0.25, 0.25, 0.75],
            },
        },
    } as const;
};

export const staggerContainer = (staggerChildren: number = 0.1, delayChildren: number = 0) => {
    return {
        hidden: {},
        show: {
            transition: {
                staggerChildren,
                delayChildren,
            },
        },
    };
};

export const glowVariant = {
    hidden: { opacity: 0, scale: 0.8 },
    show: {
        opacity: 1,
        scale: 1,
        transition: {
            duration: 1.5,
            ease: "easeOut"
        }
    },
    hover: {
        scale: 1.05,
        filter: "brightness(1.2) drop-shadow(0 0 8px rgba(212, 175, 55, 0.6))",
        transition: { duration: 0.3 }
    }
};
