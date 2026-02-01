import React from "react";

const ResultsLayout: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  return (
    <div>
      <main>{children}</main>
      <footer>
        <p>&copy; 2023 CV Skills App</p>
      </footer>
    </div>
  );
};

export default ResultsLayout;
