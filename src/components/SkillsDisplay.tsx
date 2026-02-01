import React from "react";
import styles from "./SkillsDisplay.module.css";

interface SkillsDisplayProps {
  skills: string[];
}

const SkillsDisplay: React.FC<SkillsDisplayProps> = ({ skills }) => {
  return (
    <div className={styles.skillsContainer}>
      <h2 className={styles.heading}>Skills</h2>
      <ul className={styles.skillsList}>
        {skills.map((skill, index) => (
          <li className={styles.skillItem} key={index}>
            {skill}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SkillsDisplay;
