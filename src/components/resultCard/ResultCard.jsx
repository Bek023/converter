import React from "react";
import { Card, Button } from "antd";
import styles from "./ResultCard.module.css";

const ResultCard = ({ message }) => {
  return (
    <Card className={styles.resultCard}>
      <h3>{message}</h3>
      <Button type="primary">Download</Button>
    </Card>
  );
};

export default ResultCard;
