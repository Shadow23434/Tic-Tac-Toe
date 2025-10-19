import React from "react";

export default function Button({
    children,
    onClick,
    type = "button",
    className = "",
    style = {},
    disabled = false,
    variant = "primary", // "primary" | "secondary" | "danger" | "neon"
    icon = null,
    iconColor = "#3BFDFC",
    neonBorderColor = "#3BFDFC",
    ...props
}) {
    // Basic style variants
    const base =
        "px-4 py-4 rounded-lg font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 flex items-center gap-2 cursor-pointer";
    const variants = {
        primary:
            "bg-gradient-to-r from-blue-500 to-purple-500 text-white hover:scale-105 hover:from-blue-600 hover:to-purple-600",
        secondary:
            "bg-gray-200 text-gray-800 hover:bg-gray-300",
        danger:
            "bg-red-500 text-white hover:bg-red-600",
        neon:
            "bg-transparent text-white hover:scale-105 shadow-neon"
    };

    const neonStyle =
        variant === "neon"
            ? {
                border: `2px solid ${neonBorderColor}`,
                boxShadow: `0 0 4px ${neonBorderColor}, 0 0 8px ${neonBorderColor}80`
            }
            : {};

    return (
        <button
            type={type}
            onClick={onClick}
            className={`${base} ${variants[variant]} ${className}`}
            style={{ ...style, ...neonStyle }}
            disabled={disabled}
            {...props}
        >
            {icon && (
                <span
                    style={{
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: iconColor,
                    }}
                >
                    {icon}
                </span>
            )}
            {children}
        </button>
    );
}