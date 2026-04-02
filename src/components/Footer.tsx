const Footer = () => {
  return (
    <footer
      className="py-8 px-4 text-center"
      style={{
        backgroundColor: "#0a1628",
      }}
    >
      <p className="text-xs tracking-[0.15em]" style={{ color: "rgba(148, 163, 184, 0.4)" }}>
        © {new Date().getFullYear()}{" "}
        <span className="font-serif" style={{ color: "rgba(34, 211, 238, 0.5)" }}>
          BHUMIKA NARULA
        </span>
        . Built with React & ❤️
      </p>
    </footer>
  );
};

export default Footer;
