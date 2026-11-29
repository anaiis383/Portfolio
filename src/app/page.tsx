import ThemeToggle from "@/components/ui/ThemeToggle";

export default function Home() {
  return (
    <main className="wrap" style={{ padding: "4rem 1.5rem" }}>
      <p className="mono" style={{ color: "var(--mute)" }}>
        test du design system
      </p>
      <h1 className="title-grad">
        Je conçois des systèmes d’information, de la base de données à l’interface.
      </h1>
      <p style={{ color: "var(--lav2)", fontWeight: 400 }}>
        Ingénieure systèmes d’information & développeuse full-stack
      </p>
      <div style={{ display: "flex", gap: "0.8rem", flexWrap: "wrap", margin: "1.5rem 0" }}>
        <a className="btn" href="#">Me recruter</a>
        <a className="btn o" href="#">Télécharger mon CV</a>
        <ThemeToggle />
      </div>
    </main>
  );
}