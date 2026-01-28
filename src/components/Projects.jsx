export default function Projects() {
  return (
    <section id="projects" style={styles.projects}>
      <h2>Projects</h2>

      <div style={styles.grid}>
        <div style={styles.card}>
          <h3>Portfolio Website</h3>
          <p>Personal responsive portfolio built with React and deployed on Vercel.</p>
          <a href="https://github.com/priyatiwari183/port" style={styles.link}>Live Demo</a>
        </div>

        <div style={styles.card}>
          <h3>Todo App</h3>
          <p>Task management app with add, delete, and complete features using React.</p>
          <a href="https://github.com/priyatiwari183/Todo-list" style={styles.link}>Live Demo</a>
        </div>

        <div style={styles.card}>
          <h3>Landing Page</h3>
          <p>Modern landing page UI built using React and CSS.</p>
          <a href="#" style={styles.link}>Live Demo</a>
        </div>
      </div>
    </section>
  );
}

const styles = {
  projects: {
    padding: "80px 20px",
    background: "#f8fafc",
    textAlign: "center"
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px",
    maxWidth: "900px",
    margin: "40px auto"
  },
  card: {
    background: "white",
    padding: "20px",
    borderRadius: "8px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.1)"
  },
  link: {
    display: "inline-block",
    marginTop: "10px",
    color: "#38bdf8",
    fontWeight: "bold",
    textDecoration: "none"
  }
};
