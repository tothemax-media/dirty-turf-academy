interface SectionLabelProps {
  children: React.ReactNode;
  light?: boolean;
}

export default function SectionLabel({ children, light = false }: SectionLabelProps) {
  return (
    <p
      style={{
        fontFamily: "Poppins, sans-serif",
        fontWeight: 600,
        fontSize: "0.7rem",
        letterSpacing: "0.15em",
        textTransform: "uppercase",
        color: light ? "#D5ED9E" : "#015E25",
        marginBottom: "0.75rem",
        display: "block",
      }}
    >
      {children}
    </p>
  );
}
