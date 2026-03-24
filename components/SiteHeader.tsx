import Link from "next/link";
import Image from "next/image";
import CTAButton from "./CTAButton";

interface SiteHeaderProps {
  dark?: boolean;
}

export default function SiteHeader({ dark = false }: SiteHeaderProps) {
  return (
    <header
      style={{
        background: dark ? "#0b1610" : "#fff",
        borderBottom: dark ? "1px solid rgba(213,237,158,0.08)" : "1px solid #E4E4E4",
        position: "sticky",
        top: 0,
        zIndex: 100,
        boxShadow: dark ? "0 2px 20px rgba(0,0,0,0.5)" : "0 2px 8px rgba(0,0,0,0.06)",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 1.5rem",
          height: "72px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Link href="/free-training" style={{ textDecoration: "none", display: "flex", alignItems: "center" }}>
          <Image
            src="https://www.dirtyturf.com/wp-content/uploads/2021/09/transparent-logo-web-header-resize-1.png"
            alt="Dirty Turf Academy"
            width={160}
            height={50}
            style={{ objectFit: "contain", height: "44px", width: "auto" }}
            priority
          />
        </Link>
        <CTAButton href="/watch" size="sm">
          Watch the Free Training
        </CTAButton>
      </div>
    </header>
  );
}
