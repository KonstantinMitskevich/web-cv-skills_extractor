import React from "react";
import { useLocation } from "react-router-dom";
import SkillsDisplay from "../components/SkillsDisplay";
import ResultsLayout from "../layouts/ResultsLayout";

interface LocationState {
  skills: string[];
}

const ResultsPage: React.FC = () => {
  const location = useLocation<LocationState>();
  const skills = location.state?.skills || [];

  return (
    <ResultsLayout>
      <h1>CV Skills Results</h1>
      {skills.length > 0 ? (
        <SkillsDisplay skills={skills} />
      ) : (
        <p>No skills found in the CV.</p>
      )}
    </ResultsLayout>
  );
};

export default ResultsPage;
