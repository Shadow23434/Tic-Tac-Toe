export default function Title({
    children,
    color = "#fff",
    className = "",
    style = {},
    textSize = "text-3xl",
    shadowColor = "#F140BA",
    ...props
}) {
    return (
        <h2
            className={`${textSize} font-bold font-heading text-center select-none ${className}`}
            style={{
                color,
                textShadow: `0 0 3px ${shadowColor}, 0 0 6px ${shadowColor}`,
                letterSpacing: 2,
                ...style
            }}
            {...props}
        >
            {children}
        </h2>
    );
}