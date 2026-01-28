export default function Contact() {
  return (
    <section id="contact" style={styles.contact}>
      <h2>Contact Me</h2>
      <p>Let’s connect! Feel free to reach out for opportunities or collaboration.</p>

      <div style={styles.links}>
        <a href="priyutiwari4321@gmail.com" style={styles.link}>Email</a>
        <a href="https://www.linkedin.com/in/priya-tiwari-8a54ab267" target="_blank" style={styles.link}>LinkedIn</a>
        <a href="https://github.com/priyatiwari183" target="_blank" style={styles.link}>GitHub</a>
      </div>
    </section>
  );
}

const styles = {
  contact: {
    padding: "80px 20px",
    background: "#020617",
    color: "white",
    textAlign: "center"
  },
  links: {
    marginTop: "20px"
  },
  link: {
    margin: "0 10px",
    color: "#38bdf8",
    textDecoration: "none",
    fontWeight: "bold"
  }
};
