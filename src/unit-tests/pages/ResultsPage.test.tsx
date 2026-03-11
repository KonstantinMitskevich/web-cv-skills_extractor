import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { Router } from "react-router-dom";
import { createMemoryHistory } from "history";
import ResultsPage from "../../pages/ResultsPage";

describe("ResultsPage Component", () => {
  let history: any;

  beforeEach(() => {
    history = createMemoryHistory();
  });

  const renderWithRouter = (
    component: React.ReactElement,
    locationState?: any,
  ) => {
    if (locationState) {
      history.push("/results", locationState);
    }
    return render(<Router history={history}>{component}</Router>);
  };

  describe("Rendering", () => {
    it("should render page heading", () => {
      renderWithRouter(<ResultsPage />);

      expect(
        screen.getByRole("heading", { name: /cv skills results/i }),
      ).toBeInTheDocument();
    });

    it("should render within ResultsLayout", () => {
      renderWithRouter(<ResultsPage />);

      // ResultsLayout contains footer
      expect(screen.getByText(/© 2023 CV Skills App/i)).toBeInTheDocument();
    });
  });

  describe("Skills Display", () => {
    it("should display skills when skills are provided", () => {
      const skills = ["JavaScript", "React", "TypeScript"];
      renderWithRouter(<ResultsPage />, { skills });

      expect(
        screen.getByRole("heading", { name: /^skills$/i }),
      ).toBeInTheDocument();
      expect(screen.getByText("JavaScript")).toBeInTheDocument();
      expect(screen.getByText("React")).toBeInTheDocument();
      expect(screen.getByText("TypeScript")).toBeInTheDocument();
    });

    it("should display all skills in correct order", () => {
      const skills = ["Python", "Django", "PostgreSQL", "Docker"];
      renderWithRouter(<ResultsPage />, { skills });

      const listItems = screen.getAllByRole("listitem");
      expect(listItems).toHaveLength(4);
      expect(listItems[0]).toHaveTextContent("Python");
      expect(listItems[1]).toHaveTextContent("Django");
      expect(listItems[2]).toHaveTextContent("PostgreSQL");
      expect(listItems[3]).toHaveTextContent("Docker");
    });

    it("should display single skill", () => {
      const skills = ["Node.js"];
      renderWithRouter(<ResultsPage />, { skills });

      expect(screen.getByText("Node.js")).toBeInTheDocument();
      const listItems = screen.getAllByRole("listitem");
      expect(listItems).toHaveLength(1);
    });
  });

  describe("Empty State", () => {
    it('should display "No skills found" message when no skills provided', () => {
      renderWithRouter(<ResultsPage />);

      expect(
        screen.getByText(/no skills found in the cv/i),
      ).toBeInTheDocument();
      expect(screen.queryByRole("list")).not.toBeInTheDocument();
    });

    it('should display "No skills found" message when empty array is provided', () => {
      renderWithRouter(<ResultsPage />, { skills: [] });

      expect(
        screen.getByText(/no skills found in the cv/i),
      ).toBeInTheDocument();
      expect(screen.queryByRole("list")).not.toBeInTheDocument();
    });

    it('should display "No skills found" message when location state is undefined', () => {
      renderWithRouter(<ResultsPage />, undefined);

      expect(
        screen.getByText(/no skills found in the cv/i),
      ).toBeInTheDocument();
    });
  });

  describe("Edge Cases", () => {
    it("should handle skills with special characters", () => {
      const skills = ["C++", "C#", ".NET"];
      renderWithRouter(<ResultsPage />, { skills });

      expect(screen.getByText("C++")).toBeInTheDocument();
      expect(screen.getByText("C#")).toBeInTheDocument();
      expect(screen.getByText(".NET")).toBeInTheDocument();
    });

    it("should handle large number of skills", () => {
      const skills = Array.from({ length: 50 }, (_, i) => `Skill ${i + 1}`);
      renderWithRouter(<ResultsPage />, { skills });

      const listItems = screen.getAllByRole("listitem");
      expect(listItems).toHaveLength(50);
    });

    it("should handle skills with long names", () => {
      const skills = [
        "Very Long Technology Name That Might Cause Layout Issues",
      ];
      renderWithRouter(<ResultsPage />, { skills });

      expect(
        screen.getByText(
          "Very Long Technology Name That Might Cause Layout Issues",
        ),
      ).toBeInTheDocument();
    });

    it("should handle null location state gracefully", () => {
      history.push("/results", null);
      render(
        <Router history={history}>
          <ResultsPage />
        </Router>,
      );

      expect(
        screen.getByText(/no skills found in the cv/i),
      ).toBeInTheDocument();
    });

    it("should handle location state with other properties", () => {
      const skills = ["React", "Vue"];
      renderWithRouter(<ResultsPage />, { skills, otherProperty: "value" });

      expect(screen.getByText("React")).toBeInTheDocument();
      expect(screen.getByText("Vue")).toBeInTheDocument();
    });
  });
});
