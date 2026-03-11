import React, { useState } from "react";
import { useHistory } from "react-router-dom";
import FileSelector from "../components/FileSelector";
import SendButton from "../components/SendButton";
import MainLayout from "../layouts/MainLayout";
import styles from "./HomePage.module.css";

const HomePage: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const history = useHistory();

  const handleFileChange = (file: File | null) => {
    setSelectedFile(file);
  };

  const handleSendRequest = async () => {
    if (!selectedFile) return;

    const formData = new FormData();
    formData.append("file", selectedFile);

    try {
      const response = await fetch("http://localhost:5128/extract-skills", {
        method: "POST",
        body: formData,
      });

      if (response.ok) {
        const data = await response.json();
        history.push("/results", { skills: data.skills });
      } else {
        console.error("Failed to send CV");
      }
    } catch {
      console.error("Failed to send CV");
    }
  };

  return (
    <MainLayout>
      <div className={styles.container}>
        <h1 className={styles.h1}>Select Your CV</h1>
        <FileSelector onFileSelect={handleFileChange} />
        <SendButton onSend={handleSendRequest} disabled={!selectedFile} />
      </div>
    </MainLayout>
  );
};

export default HomePage;
