export default function NotFound() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        textAlign: "center",
        background: "#f8fafc",
        color: "#1e293b",
        padding: "1rem",
      }}
    >
      <h1 style={{ fontSize: "5rem", margin: 0, color: "#ef4444" }}>404</h1>
      <h2 style={{ fontSize: "1.8rem", marginBottom: "0.5rem" }}>
        Page Not Found
      </h2>
      <p style={{ fontSize: "1rem", marginBottom: "1.5rem", color: "#64748b" }}>
        Oops! The page you are looking for doesn’t exist or has been moved.
      </p>
      <a
        href="/"
        style={{
          background: "#3b82f6",
          color: "white",
          padding: "0.75rem 1.5rem",
          borderRadius: "8px",
          textDecoration: "none",
          fontWeight: "500",
          transition: "background 0.3s ease",
        }}
        onMouseOver={(e) => (e.target.style.background = "#2563eb")}
        onMouseOut={(e) => (e.target.style.background = "#3b82f6")}
      >
        Go Back Home
      </a>
    </div>
  );
}
