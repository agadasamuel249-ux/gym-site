import React from "react";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div>© {new Date().getFullYear()} Kalium Gym</div>
      <div className="footer-links">
        <a>Privacy</a>
        <a>Terms</a>
      </div>
    </footer>
  );
}
