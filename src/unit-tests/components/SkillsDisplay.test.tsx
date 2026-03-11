import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import SkillsDisplay from "../../components/SkillsDisplay";

describe("SkillsDisplay Component", () => {
  describe("Rendering", () => {
    it("should render skills heading", () => {
      render(<SkillsDisplay skills={[]} />);

      expect(
        screen.getByRole("heading", { name: /skills/i }),
      ).toBeInTheDocument();
    });

    it("should render empty list when no skills provided", () => {
      render(<SkillsDisplay skills={[]} />);

      const list = screen.getByRole("list");
      expect(list).toBeInTheDocument();
      expect(list.children).toHaveLength(0);
    });

    it("should render all skills in a list", () => {
      const skills = ["JavaScript", "React", "TypeScript"];
      render(<SkillsDisplay skills={skills} />);

      const listItems = screen.getAllByRole("listitem");
      expect(listItems).toHaveLength(3);
    });
  });

  describe("Props Validation", () => {
    it("should display correct skill names", () => {
      const skills = ["Python", "Django", "PostgreSQL"];
      render(<SkillsDisplay skills={skills} />);

      expect(screen.getByText("Python")).toBeInTheDocument();
      expect(screen.getByText("Django")).toBeInTheDocument();
      expect(screen.getByText("PostgreSQL")).toBeInTheDocument();
    });

    it("should handle single skill", () => {
      const skills = ["Node.js"];
      render(<SkillsDisplay skills={skills} />);

      expect(screen.getByText("Node.js")).toBeInTheDocument();
      const listItems = screen.getAllByRole("listitem");
      expect(listItems).toHaveLength(1);
    });

    it("should handle many skills", () => {
      const skills = Array.from({ length: 20 }, (_, i) => `Skill ${i + 1}`);
      render(<SkillsDisplay skills={skills} />);

      const listItems = screen.getAllByRole("listitem");
      expect(listItems).toHaveLength(20);
    });
  });

  describe("Edge Cases", () => {
    it("should handle skills with special characters", () => {
      const skills = ["C++", "C#", ".NET", "Node.js"];
      render(<SkillsDisplay skills={skills} />);

      expect(screen.getByText("C++")).toBeInTheDocument();
      expect(screen.getByText("C#")).toBeInTheDocument();
      expect(screen.getByText(".NET")).toBeInTheDocument();
      expect(screen.getByText("Node.js")).toBeInTheDocument();
    });

    it("should handle skills with long names", () => {
      const skills = ["Very Long Skill Name That Might Cause Layout Issues"];
      render(<SkillsDisplay skills={skills} />);

      expect(
        screen.getByText("Very Long Skill Name That Might Cause Layout Issues"),
      ).toBeInTheDocument();
    });

    it("should handle skills with numbers", () => {
      const skills = ["React 18", "Angular 15", "Vue 3"];
      render(<SkillsDisplay skills={skills} />);

      expect(screen.getByText("React 18")).toBeInTheDocument();
      expect(screen.getByText("Angular 15")).toBeInTheDocument();
      expect(screen.getByText("Vue 3")).toBeInTheDocument();
    });

    it("should handle empty string skills", () => {
      const skills = ["JavaScript", "", "React"];
      render(<SkillsDisplay skills={skills} />);

      const listItems = screen.getAllByRole("listitem");
      expect(listItems).toHaveLength(3);
    });

    it("should maintain correct order of skills", () => {
      const skills = ["First", "Second", "Third", "Fourth"];
      render(<SkillsDisplay skills={skills} />);

      const listItems = screen.getAllByRole("listitem");
      expect(listItems[0]).toHaveTextContent("First");
      expect(listItems[1]).toHaveTextContent("Second");
      expect(listItems[2]).toHaveTextContent("Third");
      expect(listItems[3]).toHaveTextContent("Fourth");
    });
  });
});
