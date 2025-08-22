import React from "react";
import { Card } from "antd";
import styles from "./FileList.module.css";

const FileList = ({ files }) => {
  return (
    <div className={styles.fileList}>
      {files.map((file, idx) => (
        <Card key={idx} className={styles.card}>
          {file.name}
        </Card>
      ))}
    </div>
  );
};

export default FileList;
