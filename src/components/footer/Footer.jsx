import React from "react";
import styles from "./Footer.module.css";
import {
  FacebookFilled,
  LinkedinFilled,
  InstagramFilled,
  YoutubeFilled,
  GlobalOutlined,
} from "@ant-design/icons";
import { Select } from "antd";
import { Link } from "react-router-dom"; // ✅ react-router-dom
import logo from "../../assets/images/logo.png";

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        {/* Links */}
        <div className={styles.links}>
          <div>
            <h4>PRODUCT</h4>
            <ul>
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/features">Features</Link>
              </li>
              <li>
                <Link to="/tools">Tools</Link>
              </li>
              <li>
                <Link to="/faq">FAQ</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4>SOLUTIONS</h4>
            <ul>
              <li>
                <Link to="/education">Education</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4>LEGAL</h4>
            <ul>
              <li>
                <Link to="/security">Security</Link>
              </li>
              <li>
                <Link to="/privacy">Privacy</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4>COMPANY</h4>
            <ul>
              <li>
                <Link to="/about">About us</Link>
              </li>
              <li>
                <Link to="/contact">Contact us</Link>
              </li>
              <li>
                <Link to="/blog">Blog</Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className={styles.bottom}>
          <div className={styles.language}>
            <Select
              defaultValue="English"
              suffixIcon={<GlobalOutlined />}
              options={[
                { value: "English", label: "English" },
                { value: "Русский", label: "Русский" },
                { value: "O‘zbekcha", label: "O‘zbekcha" },
              ]}
            />
            <div className={styles.logo}>
              <Link to="/">
                <img src={logo} alt="logo" />
              </Link>
            </div>
          </div>

          <div className={styles.socials}>
            <a href="https://facebook.com" target="_blank" rel="noreferrer">
              <FacebookFilled />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer">
              <LinkedinFilled />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer">
              <InstagramFilled />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer">
              <YoutubeFilled />
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className={styles.copy}>
          © ConvertPDFGo 2025 ® - Your PDF Editor
        </div>
      </div>
    </footer>
  );
};

export default Footer;
