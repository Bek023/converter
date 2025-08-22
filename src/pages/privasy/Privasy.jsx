import { Card, Row, Col } from "antd";
import styles from "./Privasy.module.css";

const ISOIcon = () => (
  <svg
    width="40"
    height="40"
    viewBox="0 0 64 64"
    fill="#003366"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle
      cx="32"
      cy="32"
      r="30"
      stroke="#003366"
      strokeWidth="4"
      fill="none"
    />

    <text
      x="50%"
      y="55%"
      dominantBaseline="middle"
      textAnchor="middle"
      fontWeight="bold"
      fontSize="12"
      fill="#003366"
    >
      ISO
    </text>
  </svg>
);
const GDPRIcon = () => (
  <svg
    width="40"
    height="40"
    viewBox="0 0 64 64"
    fill="#003366"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect width="64" height="64" rx="10" ry="10" fill="#003366" />
    <text
      x="50%"
      y="55%"
      dominantBaseline="middle"
      textAnchor="middle"
      fontWeight="bold"
      fontSize="12"
      fill="white"
    >
      GDPR
    </text>
  </svg>
);
const EIDASIcon = () => (
  <svg
    width="40"
    height="40"
    viewBox="0 0 64 64"
    fill="#003366"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect x="10" y="10" width="44" height="44" rx="8" ry="8" fill="#003366" />
    <text
      x="50%"
      y="55%"
      dominantBaseline="middle"
      textAnchor="middle"
      fontWeight="bold"
      fontSize="12"
      fill="white"
    >
      eIDAS
    </text>
  </svg>
);

const dataSecurity = [
  { icon: <ISOIcon />, label: "ISO 27001" },
  { icon: <GDPRIcon />, label: "GDPR" },
  { icon: <EIDASIcon />, label: "eIDAS" },
];

const orgSecurityData = [
  {
    icon: "🕹️",
    title: "Unified Account Control",
    text: "We use a unified account management system that simplifies control and monitoring of user accounts, ensuring stronger security and seamless administration.",
  },
  {
    icon: "⌨️",
    title: "Secure Password Manager",
    text: "We protect the integrity of your login credentials with a secure password management system. To further strengthen security, we implement password rotation, requiring updates every 90 days to minimize the risk of unauthorized access.",
  },
  {
    icon: "🔑",
    title: "2-Step Security Check",
    text: "We enforce Two-Factor Authentication (2FA) for all standard accounts, adding an extra layer of protection to safeguard your data, login credentials, and overall account security.",
  },
  {
    icon: "🔔",
    title: "Protected On-Site Access",
    text: "We implement advanced security measures, including alarms, fingerprint authentication, fire protection, and anti-robbery safeguards, to maintain strict control over physical access to our facilities.",
  },
  {
    icon: "🆔",
    title: "Employee Lifecycle Management",
    text: "Our onboarding and offboarding processes follow a security-focused checklist, ensuring that employee access is always aligned with our strict security standards.",
  },
  {
    icon: "🔒",
    title: "Minimum Access Principle",
    text: "At ConvertPDFGo, we strictly follow the principle of least privilege, ensuring each user has only the access needed for their role. This minimizes security risks and strengthens overall protection.",
  },
];

const PrivacySection = () => {
  return (
    <section className={styles.container}>
      <div className={styles.header}>
        <h2>Your Privacy, Our Priority</h2>
        <p>
          At ConvertPDFGo, we take the security of your documents seriously. All
          files are encrypted during transfer and automatically deleted from our
          servers after processing.
        </p>
        <p>
          We never store, sell, or share your personal data — your privacy is
          always protected. Our mission is to ensure a safe, reliable, and
          worry-free experience every time you use our tools.
        </p>
      </div>

      <div className={styles.dataSecurity}>
        <h3>Data Security Compliance</h3>
        <p>
          Our system is designed to comply with the following internationally
          recognized security standards. At every stage, we take strict measures
          to protect your data.
        </p>
        <Row gutter={[20, 20]} justify="center">
          {dataSecurity.map(({ icon, label }) => (
            <Col xs={24} sm={8} key={label}>
              <Card hoverable className={styles.card}>
                <div className={styles.icon}>{icon}</div>
                <h4>{label}</h4>
              </Card>
            </Col>
          ))}
        </Row>
      </div>

      <div className={styles.orgSecurity}>
        <h3>Organizational Security</h3>
        <p>
          Learn about the robust measures and protocols we use at ConvertPDFGo
          to safeguard our internal operations and protect your data.
        </p>
        <Row gutter={[24, 24]}>
          {orgSecurityData.map(({ icon, title, text }) => (
            <Col xs={24} sm={12} md={8} key={title}>
              <div className={styles.orgCard}>
                <div className={styles.orgIcon}>{icon}</div>
                <h4>{title}</h4>
                <p>{text}</p>
              </div>
            </Col>
          ))}
        </Row>
      </div>
    </section>
  );
};

export default PrivacySection;
