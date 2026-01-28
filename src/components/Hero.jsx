export default function Hero() {
  return (
    <section id="hero" style={styles.hero}>
      <h1>
        Hi, I'm <span style={styles.name}>Priya</span> 👋
      </h1>
      <h2>Frontend Developer | React.js</h2>
      <p>
        I build modern, responsive, and user-friendly web applications.
      </p>

      <div>
        <a href="#projects" style={styles.btnPrimary}>
          View Projects
        </a>
        <a href="https://github.com/priyatiwari183/priya-resume" style={styles.btnSecondary}>
          Download Resume
        </a>
      </div>
    </section>
  );
}

const styles = {
  hero: {
    minHeight: "80vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(to right, #020617, #0f172a)",
    color: "white",
    textAlign: "center",
    padding: "40px"
  },
  name: {
    color: "#38bdf8"
  },
  btnPrimary: {
    marginTop: "20px",
    marginRight: "10px",
    padding: "12px 24px",
    background: "#38bdf8",
    color: "black",
    textDecoration: "none",
    borderRadius: "5px",
    fontWeight: "bold"
  },
  btnSecondary: {
    marginTop: "20px",
    padding: "12px 24px",
    border: "2px solid #38bdf8",
    color: "#38bdf8",
    textDecoration: "none",
    borderRadius: "5px",
    fontWeight: "bold"
  }
};
