import { Card, Row, Col } from "antd";
import styles from "./Service.module.css";
import pdfto from "../../assets/images/pdfto.png";
import word from "../../assets/images/wordtopdf.png";
import pdfs from "../../assets/images/pdfs.png";
import re from "../../assets/images/re.png";
import tool from "../../assets/images/tools.png";
import people from "../../assets/images/people.png";

const services = [
  {
    title: "Merge your PDF files effortlessly in any order you like.",
    desc: "Create a single document with just a few clicks",
    img: pdfto,
  },
  {
    title: "Transform your Word files to high-quality PDFs with ease.",
    desc: "Create a single PDF from your Word file effortlessly",
    img: word,
  },
  {
    title: "Separate pages from your PDF with ease and full control.",
    desc: "Make a new PDF from selected pages — quick and easy.",
    img: pdfs,
  },
];

const stats = [
  {
    number: "7,272M",
    label: "Serving users with PDF tools since launch",
    icon: re,
  },
  {
    number: "95",
    label: "Largest number of online PDF tools available on WEB",
    icon: tool,
  },
  {
    number: "100,000",
    label: "Join our happy members and use PDF Candy daily",
    icon: people,
  },
];

const ServiceSection = () => {
  return (
    <div className={styles.wrapper}>
      <h2 className={styles.heading}>Access the service you need with ease</h2>

      {/* Services */}
      <Row gutter={[24, 24]} justify="center">
        {services.map((service, index) => (
          <Col xs={24} sm={12} md={8} key={index}>
            <Card className={styles.card} hoverable>
              <img
                src={service.img}
                alt={service.title}
                className={styles.icon}
              />
              <h3 className={styles.cardTitle}>{service.title}</h3>
              <p className={styles.cardDesc}>{service.desc}</p>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Stats */}
      <div className={styles.stats}>
        <h2 className={styles.statsHeading}>
          Most Reliable Online PDF Editor & Converter
        </h2>
        <Row gutter={[24, 24]} justify="center">
          {stats.map((stat, index) => (
            <Col xs={24} sm={12} md={8} key={index}>
              <div className={styles.statBox}>
                <div className={styles.statNumber}>
                  <img src={stat.icon} alt="a" />
                  {stat.number}
                </div>
                <p className={styles.statLabel}>{stat.label}</p>
              </div>
            </Col>
          ))}
        </Row>
      </div>
    </div>
  );
};

export default ServiceSection;
