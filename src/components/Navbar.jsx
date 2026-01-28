export default function Navbar() {
  return (
    <nav style={styles.nav}>
      <h2>Priya.dev</h2>
      <div>
        <a href="#about" style={styles.link}>About</a>
        <a href="#projects" style={styles.link}>Projects</a>
        <a href="#skills" style={styles.link}>Skills</a>
        <a href="#contact" style={styles.link}>Contact</a>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "20px 40px",
    background: "#020617",
    color: "white",
    position: "sticky",
    top: 0
  },
  link: {
    marginLeft: "20px",
    color: "#38bdf8",
    textDecoration: "none",
    fontWeight: "bold"
  }
};
