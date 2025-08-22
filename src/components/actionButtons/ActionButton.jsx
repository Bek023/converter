import React from "react";
import { Button } from "antd";
import styles from "./ActionButton.module.css";

const ActionButton = ({ text, onClick }) => {
  return (
    <div className={styles.container}>
      <Button
        type="primary"
        size="large"
        onClick={onClick}
        className={styles.button}
      >
        {text}
      </Button>
    </div>
  );
};

export default ActionButton;
