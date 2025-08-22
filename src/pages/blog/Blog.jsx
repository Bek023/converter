import { Card, Row, Col, Button } from "antd";
import styles from "./Blog.module.css";

const blogPosts = [
  {
    image: "/images/blog1.png",
    title: "How to Combine PDF Files without Acrobat on Different OS",
    description: "Adobe Acrobat is a well-known software...",
    views: 41,
    date: "21 Aug, 2025",
  },
  {
    image: "/images/blog2.png",
    title: "How to Convert JPG to PDF",
    description:
      "JPG is the format commonly used for storing images on phones and computers. However, PDF ...",
    views: 41,
    date: "21 Aug, 2025",
  },
  {
    image: "/images/blog3.png",
    title: "How to Save a PDF as a JPEG: 5 Methods",
    description: "Knowing how to save a PDF as JPEG can be...",
    views: 41,
    date: "21 Aug, 2025",
  },
];

const featuredPosts = [
  {
    image: "/images/blog4.png",
    title: "Convert PDF to JPG",
    description:
      "Convert every page of a PDF into a JPG file or extract all embedded images inside a PDF and save them as JPG files",
    views: 41,
    date: "21 Aug, 2025",
  },
  {
    image: "/images/blog5.png",
    title: "How to convert PDFs: The complete guide",
    description:
      "A single post containing all of your free PDF conversion tools, with simple how-to guides on converting between PDF and Word, PowerPoint, Excel, Websites, PDF/A, and image formats.",
    views: 41,
    date: "21 Aug, 2025",
  },
];

const BlogSection = () => {
  return (
    <section className={styles.container}>
      <header className={styles.header}>
        <h2>Welcome to ConvertPDFGo Blog!</h2>
        <p>
          Explore helpful articles, practical tips, and step-by-step guides for
          working with your PDF and other digital files.
        </p>
      </header>

      <Row gutter={[24, 24]} justify="center" className={styles.postCards}>
        {blogPosts.map(({ image, title, description, views, date }, idx) => (
          <Col xs={24} sm={12} md={8} key={idx}>
            <Card
              hoverable
              cover={
                <img alt={title} src={image} className={styles.postImage} />
              }
              className={styles.card}
            >
              <h4 className={styles.title}>{title}</h4>
              <p className={styles.description}>{description}</p>
              <div className={styles.cardFooter}>
                <span className={styles.meta}>
                  👁️ {views} &nbsp;|&nbsp; {date}
                </span>
                <Button
                  type="primary"
                  size="small"
                  className={styles.readMoreBtn}
                >
                  Read More
                </Button>
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      <div className={styles.featured}>
        <Row gutter={[24, 24]} align="middle">
          <Col xs={24} md={12}>
            <img
              src={featuredPosts[0].image}
              alt={featuredPosts[0].title}
              className={styles.featuredImage}
            />
          </Col>
          <Col xs={24} md={12} className={styles.featuredText}>
            <h3>{featuredPosts[0].title}</h3>
            <p>{featuredPosts[0].description}</p>
            <div className={styles.cardFooter}>
              <span className={styles.meta}>
                👁️ {featuredPosts[0].views} &nbsp;|&nbsp;{" "}
                {featuredPosts[0].date}
              </span>
              <Button
                type="primary"
                size="small"
                className={styles.readMoreBtn}
              >
                Read More
              </Button>
            </div>
          </Col>
        </Row>
        <Row
          gutter={[24, 24]}
          align="middle"
          className={styles.featuredReverse}
        >
          <Col xs={24} md={12} className={styles.featuredText}>
            <h3>{featuredPosts[1].title}</h3>
            <p>{featuredPosts[1].description}</p>
            <div className={styles.cardFooter}>
              <span className={styles.meta}>
                👁️ {featuredPosts[1].views} &nbsp;|&nbsp;{" "}
                {featuredPosts[1].date}
              </span>
              <Button
                type="primary"
                size="small"
                className={styles.readMoreBtn}
              >
                Read More
              </Button>
            </div>
          </Col>
          <Col xs={24} md={12}>
            <img
              src={featuredPosts[1].image}
              alt={featuredPosts[1].title}
              className={styles.featuredImage}
            />
          </Col>
        </Row>
      </div>
    </section>
  );
};

export default BlogSection;
