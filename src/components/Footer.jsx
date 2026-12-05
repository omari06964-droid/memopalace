function Footer() {
  return (
    <footer className="footer">
      <p>🏛️ MemoPalace · A memory training learning project</p>
      <p className="footer__small">
        © {new Date().getFullYear()} · Your data is saved on your device only
      </p>
    </footer>
  );
}

export default Footer;