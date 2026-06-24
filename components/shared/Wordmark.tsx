/* TODO: replace --font-wordmark with exact brand typeface from logo */

interface WordmarkProps {
  size?: "sm" | "default" | "lg";
  className?: string;
}

export default function Wordmark({
  size = "default",
  className = "",
}: WordmarkProps) {
  const textSize =
    size === "sm"
      ? "text-xl md:text-2xl"
      : size === "lg"
        ? "text-3xl md:text-4xl lg:text-5xl"
        : "text-2xl md:text-3xl";

  return (
    <span
      className={`font-serif font-semibold tracking-wide whitespace-nowrap select-none ${textSize} ${className}`}
      style={{
        background: "linear-gradient(180deg, #E4CC86, #C7A24E 45%, #9C7A2E)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        filter: "drop-shadow(0 2px 12px rgba(0,0,0,0.35))",
      }}
      aria-label="Cranberry Lawns"
    >
      Cranberry Lawns
    </span>
  );
}
