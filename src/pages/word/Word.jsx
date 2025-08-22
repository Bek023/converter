import React, { useState } from "react";
import UploadArea from "../../components/upload/Upload";
import FileList from "../../components/fileList/FileList";
import ActionButton from "../../components/actionButtons/ActionButton";
import ResultCard from "../../components/resultCard/ResultCard";
import styles from "./Word.module.css";

const Word = () => {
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
            <h1>Convert WORD to PDF</h1>
            <p>
              Make DOC and DOCX files easy to read by converting them to PDF.
            </p>
            <UploadArea onChange={handleUpload} count={1} />
            <FileList files={files} />
            {files?.length === 1 && (
              <ActionButton text="Convert to PDF" onClick={handleMerge} />
            )}
          </div>
        </>
      ) : (
        <ResultCard message="WORD file has been converted to PDF" />
      )}
    </div>
  );
};

export default Word;
