import React from "react";
import { Card } from "antd";
import styles from "./Preview.module.css";

const PagePreview = ({ pages }) => {
  return (
    <div className={styles.previewGrid}>
      {pages.map((page, index) => (
        <Card key={index} className={styles.pageCard}>
          Page {page}
        </Card>
      ))}
    </div>
  );
};

export default PagePreview;
