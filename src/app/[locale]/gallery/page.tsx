function ComingSoon({ title, icon }: { title: string, icon: string }) {
  return (
    <div style={{
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      minHeight: "70vh", gap: "24px", color: "var(--text-secondary)"
    }}>
      <span style={{ fontSize: "64px", opacity: 0.5 }}>{icon}</span>
      <h1 style={{ fontFamily: "var(--font-display)", fontSize: "32px", color: "var(--text-primary)" }}>{title}</h1>
      <p>Dieser Bereich befindet sich noch in der Entwicklung.</p>
      <button className="btn btn-primary" style={{ marginTop: "16px" }}>🔥 Premium Version</button>
    </div>
  );
}

export default function GalleryPage() {
  return <ComingSoon title="Private Galerie" icon="🖼️" />;
}
