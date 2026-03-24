"use client";
import Link from "next/link";
import Image from "next/image";

export default function MinimalHeader() {
  return (
    <header
      style={{
        background: "linear-gradient(180deg, #01712D 0%, #006528 100%)",
        borderBottom: "none",
        position: "sticky",
        top: 0,
        zIndex: 100,
        boxShadow: "0 2px 20px rgba(0,0,0,0.3)",
      }}
    >
      {/* Top bar */}
      <div
        style={{
          background: "rgba(0,0,0,0.15)",
          padding: "0.4rem 1.5rem",
          display: "flex",
          justifyContent: "center",
          gap: "2rem",
          flexWrap: "wrap",
        }}
      >
        <span style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.7)", fontWeight: 500 }}>
          Serving Arizona &amp; Nevada
        </span>
        <span style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.7)", fontWeight: 500 }}>
          (602) 638-8777
        </span>
      </div>

      {/* Main header */}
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
            alt="Dirty Turf"
            width={160}
            height={50}
            style={{ objectFit: "contain", height: "44px", width: "auto" }}
            priority
          />
        </Link>

        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <Link
            href="/free-training"
            className="dt-btn-orange"
            style={{
              padding: "10px 24px",
              fontSize: "0.85rem",
              textDecoration: "none",
            }}
          >
            Get Started
          </Link>
        </div>
      </div>
    </header>
  );
}
