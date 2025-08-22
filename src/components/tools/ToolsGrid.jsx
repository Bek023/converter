import React, { useState } from "react";
import { Card, Row, Col, Segmented } from "antd";
import styles from "./ToolsGrid.module.css";

const tools = [
  {
    title: "Merge PDF",
    desc: "Combine PDFs in the order you want with the easiest PDF merger available.",
    category: "Convert",
  },
  {
    title: "Split PDF",
    desc: "Split PDFs easily into multiple files.",
    category: "Convert",
  },
  {
    title: "Extract",
    desc: "Extract specific pages from PDF.",
    category: "Pages",
  },
  { title: "Remove", desc: "Remove pages from PDF.", category: "Pages" },
  { title: "Rotate", desc: "Rotate pages inside PDF.", category: "Pages" },
  {
    title: "JPG to PDF",
    desc: "Convert JPG images into PDF.",
    category: "Convert",
  },
  {
    title: "PDF to JPG",
    desc: "Convert PDF pages into JPG images.",
    category: "Convert",
  },
  {
    title: "PDF to Word",
    desc: "Convert PDF into Word document.",
    category: "Convert",
  },
  {
    title: "Word to PDF",
    desc: "Convert Word document into PDF.",
    category: "Convert",
  },
  {
    title: "Excel to PDF",
    desc: "Convert Excel file into PDF.",
    category: "Convert",
  },
  {
    title: "PPT to PDF",
    desc: "Convert PowerPoint into PDF.",
    category: "Convert",
  },
  { title: "Watermark", desc: "Add watermark to PDF file.", category: "Edit" },
  {
    title: "Page Numbers",
    desc: "Add page numbers to PDF file.",
    category: "Edit",
  },
  { title: "Crop", desc: "Crop PDF pages.", category: "Edit" },
  {
    title: "Lock PDF",
    desc: "Protect PDF with password.",
    category: "Security",
  },
  {
    title: "Unlock PDF",
    desc: "Remove password from PDF.",
    category: "Security",
  },
  {
    title: "Share Link",
    desc: "Share your PDF file with link.",
    category: "Share",
  },
];

const categories = ["All", "Convert", "Pages", "Edit", "Security", "Share"];

const ToolsGrid = () => {
  const [selected, setSelected] = useState("All");

  const filteredTools =
    selected === "All"
      ? tools
      : tools.filter((tool) => tool.category === selected);

  return (
    <div className={styles.wrapper}>
      <h1 className={styles.title}>
        Everything you need for PDFs, all together
      </h1>
      <p className={styles.subtitle}>
        Access all the essential PDF tools — completely FREE and incredibly easy
        to use. Merge, split, compress, convert, rotate, unlock, and add
        watermarks to your PDFs in seconds.
      </p>

      <div className={styles.segmentWrapper}>
        <Segmented
          options={categories}
          value={selected}
          onChange={setSelected}
          block
          size="large"
        />
      </div>

      <Row gutter={[16, 16]}>
        {filteredTools.map((tool, index) => (
          <Col xs={24} sm={12} md={8} lg={6} key={index}>
            <Card className={styles.card} hoverable>
              <h3 className={styles.cardTitle}>{tool.title}</h3>
              <p className={styles.cardDesc}>{tool.desc}</p>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default ToolsGrid;
