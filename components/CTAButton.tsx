import Link from "next/link";

interface CTAButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  fullWidth?: boolean;
  size?: "sm" | "md" | "lg";
  type?: "button" | "submit";
  onClick?: () => void;
}

export default function CTAButton({
  href,
  children,
  variant = "primary",
  fullWidth = false,
  size = "md",
  type,
  onClick,
}: CTAButtonProps) {
  const padding = size === "sm" ? "0.625rem 1.25rem" : size === "lg" ? "1.125rem 2.5rem" : "0.875rem 1.75rem";
  const fontSize = size === "sm" ? "0.875rem" : size === "lg" ? "1.05rem" : "0.95rem";

  const baseStyle: React.CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    padding,
    fontSize,
    fontWeight: 700,
    fontFamily: "Poppins, sans-serif",
    textDecoration: "none",
    cursor: "pointer",
    border: "2px solid transparent",
    transition: "all 0.2s ease",
    width: fullWidth ? "100%" : "auto",
    lineHeight: 1.4,
    letterSpacing: "0.01em",
  };

  const primaryStyle: React.CSSProperties = {
    ...baseStyle,
    background: "#FF9002",
    color: "#fff",
    borderColor: "#FF9002",
    boxShadow: "0 4px 14px rgba(255,144,2,0.25)",
  };

  const secondaryStyle: React.CSSProperties = {
    ...baseStyle,
    background: "transparent",
    color: "#01712D",
    borderColor: "#01712D",
  };

  const secondaryLightStyle: React.CSSProperties = {
    ...baseStyle,
    background: "transparent",
    color: "#fff",
    borderColor: "rgba(255,255,255,0.7)",
  };

  const computedStyle = variant === "primary" ? primaryStyle : secondaryStyle;

  if (type === "submit" || type === "button") {
    return (
      <button type={type} onClick={onClick} style={computedStyle}>
        {children}
      </button>
    );
  }

  return (
    <Link href={href} style={computedStyle}>
      {children}
    </Link>
  );
}

export function CTAButtonLight({
  href,
  children,
  fullWidth = false,
  size = "md",
}: Omit<CTAButtonProps, "variant">) {
  const padding = size === "sm" ? "0.625rem 1.25rem" : size === "lg" ? "1.125rem 2.5rem" : "0.875rem 1.75rem";
  const fontSize = size === "sm" ? "0.875rem" : size === "lg" ? "1.05rem" : "0.95rem";

  return (
    <Link
      href={href}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        padding,
        fontSize,
        fontWeight: 700,
        fontFamily: "Poppins, sans-serif",
        textDecoration: "none",
        cursor: "pointer",
        border: "2px solid rgba(255,255,255,0.7)",
        background: "transparent",
        color: "#fff",
        transition: "all 0.2s ease",
        width: fullWidth ? "100%" : "auto",
        letterSpacing: "0.01em",
      }}
    >
      {children}
    </Link>
  );
}
