import React, { useState } from "react";
import PdfUpload from "../../components/upload/Upload";
import FileList from "../../components/fileList/FileList";
import ActionButton from "../../components/actionButtons/ActionButton";
import ResultCard from "../../components/resultCard/ResultCard";
import styles from "./Merge.module.css";

const MergePage = () => {
  const [files, setFiles] = useState([]);
  const [merged, setMerged] = useState(false);

  const handleUpload = ({ fileList }) => {
    setFiles(fileList.map((f) => f.originFileObj));
  };

  const handleMerge = () => {
    setMerged(true);
  };

  return (
    <div>
      {!merged ? (
        <>
          <div className={styles.container}>
            <h1>Merge PDF files</h1>
            <p>
              Combine PDFs in the order you want with the easiest PDF merger
              available.
            </p>
            <PdfUpload onChange={handleUpload} />
            <FileList files={files} />
            {files.length > 1 && (
              <ActionButton text="Merge PDF" onClick={handleMerge} />
            )}
          </div>
        </>
      ) : (
        <ResultCard message="PDF files have been merged!" />
      )}
    </div>
  );
};

export default MergePage;
