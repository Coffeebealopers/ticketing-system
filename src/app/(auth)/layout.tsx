import Image from "next/image";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ minHeight: "100vh", position: "relative" }}>
      {/* BACKGROUND IMAGE */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          backgroundImage: "url('/dictbackground.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          zIndex: -2,
        }}
      />

      {/* DARK OVERLAY */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.35), rgba(0,0,0,0.35))",
          zIndex: -1,
        }}
      />

      {/* TOP BAND */}
      <div
        style={{
          background: "rgba(255,255,255,0.15)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid rgba(255,255,255,0.25)",
        }}
      >
        <div
          style={{
            maxWidth: 1100,
            margin: "0 auto",
            padding: "8px 18px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 16,
          }}
        >
          {/* LEFT */}
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <Image
              src="/DICT.png"
              alt="DICT"
              width={70}
              height={70}
              priority
              style={{ height: "auto", width: 70, objectFit: "contain" }}
            />

            <div style={{ lineHeight: 1.1 }}>
              <div
                style={{
                  fontSize: 11,
                  letterSpacing: 1,
                  fontWeight: 800,
                  color: "#ffffff",
                  textTransform: "uppercase",
                }}
              >
                Republic of the Philippines
              </div>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 900,
                  color: "#ffffff",
                  textTransform: "uppercase",
                }}
              >
                Department of Information and Communications Technology
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <Image
            src="/bagongpilipinas.png"
            alt="Bagong Pilipinas"
            width={120}
            height={40}
            priority
            style={{ height: "auto", width: 90, objectFit: "contain" }}
          />
        </div>
      </div>

      {/* BODY (NO FLOATING CARD) */}
      <div
        style={{
          maxWidth: 520,
          margin: "60px auto",
          padding: "0 18px",
        }}
      >
        {children}

        <div
          style={{
            textAlign: "center",
            marginTop: 24,
            fontSize: 12,
            color: "rgba(255,255,255,0.85)",
            textShadow: "0 2px 10px rgba(0,0,0,0.35)",
          }}
        >
          © {new Date().getFullYear()} DICT • MISS Department
        </div>
      </div>
    </div>
  );
}