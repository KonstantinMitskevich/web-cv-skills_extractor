import React from "react";
import styles from "./SendButton.module.css";

interface SendButtonProps {
  onSend: () => void;
  disabled?: boolean;
}

const SendButton: React.FC<SendButtonProps> = ({ onSend, disabled }) => {
  return (
    <button className={styles.sendButton} onClick={onSend} disabled={disabled}>
      Send CV
    </button>
  );
};

export default SendButton;
