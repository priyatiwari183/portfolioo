export default function About() {
  return (
    <section id="about" style={styles.about}>
      <h2>About Me</h2>
      <p>
        I’m Priya, a passionate Frontend Developer focused on building clean and
        responsive web interfaces using React.js. I enjoy turning ideas into
        real-world projects and continuously improving my development skills.
      </p>

      <p>
        Currently, I’m looking for internship opportunities where I can
        contribute to real products, learn from experienced developers, and
        grow as a professional in the tech industry.
      </p>
    </section>
  );
}

const styles = {
  about: {
    padding: "80px 20px",
    maxWidth: "800px",
    margin: "0 auto",
    textAlign: "center"
  }
};
