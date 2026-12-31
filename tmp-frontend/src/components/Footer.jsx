function Footer() {
  const year = new Date().getFullYear();

  return <footer className="footer">TMP - {year}</footer>;
}

export default Footer;
