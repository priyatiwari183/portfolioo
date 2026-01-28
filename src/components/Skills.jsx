export default function Skills() {
  return (
    <section id="skills" style={styles.skills}>
      <h2>Skills</h2>

      <div style={styles.list}>
        <span style={styles.badge}>HTML</span>
        <span style={styles.badge}>CSS</span>
        <span style={styles.badge}>JavaScript</span>
        <span style={styles.badge}>React</span>
        <span style={styles.badge}>Git</span>
        <span style={styles.badge}>GitHub</span>
        <span style={styles.badge}>Vercel</span>
      </div>
    </section>
  );
}

const styles = {
  skills: {
    padding: "80px 20px",
    textAlign: "center"
  },
  list: {
    marginTop: "30px"
  },
  badge: {
    display: "inline-block",
    margin: "10px",
    padding: "10px 20px",
    borderRadius: "20px",
    background: "#0f172a",
    color: "white",
    fontWeight: "bold"
  }
};
