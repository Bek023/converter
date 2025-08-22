import { useState } from "react";
import { Upload, message } from "antd";
import { UploadOutlined } from "@ant-design/icons";
import styles from "./Upload.module.css";

// Separate Upload Component
const PdfUpload = ({ onFileUpload, onChange, count }) => {
  const [fileList, setFileList] = useState([]);

  const handleUpload = (info) => {
    console.log(info);
    onChange && onChange(info);
    let newFileList = [...info.fileList];

    newFileList = newFileList.slice(-count);

    newFileList = newFileList.map((file) => {
      if (true) {
        file.url = file?.response?.url;
      }
      return file;
    });

    setFileList(newFileList);

    if (true) {
      message.success(`${info?.file.name} file uploaded successfully`);
      if (onFileUpload) {
        onFileUpload(info?.file);
      }
    } else if (info.file.status === "error") {
      message.error(`${info.file.name} file upload failed.`);
    }
  };

  const uploadProps = {
    name: "file",
    multiple: false,
    accept: ".pdf",
    action: "https://www.mocky.io/v2/5cc8019d300000980a055e76",
    fileList,
    onChange: handleUpload,
    beforeUpload: (file) => {
      const isPDF = file.type === "application/pdf";
      if (!isPDF) {
        message.error("You can only upload PDF files!");
      }
      return isPDF || Upload.LIST_IGNORE;
    },
  };

  return (
    <div className={styles.uploadArea}>
      <Upload.Dragger {...uploadProps} className={styles.uploader}>
        <p className={styles.uploadIcon}>
          <UploadOutlined />
        </p>
        <p className={styles.uploadText}>
          Click or drag PDF file to this area to upload
        </p>
        <p className={styles.uploadHint}>Support for a single PDF file</p>
      </Upload.Dragger>
    </div>
  );
};
export default PdfUpload;
