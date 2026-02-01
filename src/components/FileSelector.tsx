import React, { useState } from "react";
import styles from "./FileSelector.module.css";

const FileSelector: React.FC<{ onFileSelect: (file: File | null) => void }> = ({
  onFileSelect,
}) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] || null;
    setSelectedFile(file);
    onFileSelect(file);
  };

  return (
    <div className={styles.fileSelector}>
      <input
        className={styles.input}
        type="file"
        accept=".pdf"
        onChange={handleFileChange}
      />
      {selectedFile && (
        <p className={styles.selectedFile}>
          Selected file: {selectedFile.name}
        </p>
      )}
    </div>
  );
};

export default FileSelector;
