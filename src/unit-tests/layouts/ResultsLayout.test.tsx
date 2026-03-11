import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import ResultsLayout from "../../layouts/ResultsLayout";

describe("ResultsLayout Component", () => {
  describe("Rendering", () => {
    it("should render footer with copyright", () => {
      render(
        <ResultsLayout>
          <div>Test Content</div>
        </ResultsLayout>,
      );

      expect(screen.getByText(/© 2023 CV Skills App/i)).toBeInTheDocument();
    });

    it("should render children content", () => {
      render(
        <ResultsLayout>
          <div data-testid="test-content">Test Content</div>
        </ResultsLayout>,
      );

      expect(screen.getByTestId("test-content")).toBeInTheDocument();
      expect(screen.getByText("Test Content")).toBeInTheDocument();
    });

    it("should not render header", () => {
      const { container } = render(
        <ResultsLayout>
          <div>Content</div>
        </ResultsLayout>,
      );

      const header = container.querySelector("header");
      expect(header).not.toBeInTheDocument();
    });
  });

  describe("Layout Structure", () => {
    it("should have correct semantic HTML structure", () => {
      const { container } = render(
        <ResultsLayout>
          <div>Content</div>
        </ResultsLayout>,
      );

      const main = container.querySelector("main");
      const footer = container.querySelector("footer");

      expect(main).toBeInTheDocument();
      expect(footer).toBeInTheDocument();
    });

    it("should render children inside main element", () => {
      const { container } = render(
        <ResultsLayout>
          <div data-testid="content">Page Content</div>
        </ResultsLayout>,
      );

      const main = container.querySelector("main");
      const content = screen.getByTestId("content");

      expect(main).toContainElement(content);
    });
  });

  describe("Children Rendering", () => {
    it("should render multiple children elements", () => {
      render(
        <ResultsLayout>
          <div data-testid="child1">Child 1</div>
          <div data-testid="child2">Child 2</div>
          <div data-testid="child3">Child 3</div>
        </ResultsLayout>,
      );

      expect(screen.getByTestId("child1")).toBeInTheDocument();
      expect(screen.getByTestId("child2")).toBeInTheDocument();
      expect(screen.getByTestId("child3")).toBeInTheDocument();
    });

    it("should render complex child components", () => {
      render(
        <ResultsLayout>
          <div>
            <h1>Results Title</h1>
            <ul>
              <li>Item 1</li>
              <li>Item 2</li>
            </ul>
          </div>
        </ResultsLayout>,
      );

      expect(
        screen.getByRole("heading", { name: /results title/i }),
      ).toBeInTheDocument();
      expect(screen.getByRole("list")).toBeInTheDocument();
      expect(screen.getAllByRole("listitem")).toHaveLength(2);
    });

    it("should handle empty children", () => {
      render(<ResultsLayout>{null}</ResultsLayout>);

      expect(screen.getByText(/© 2023 CV Skills App/i)).toBeInTheDocument();
    });
  });

  describe("Edge Cases", () => {
    it("should render with string children", () => {
      render(<ResultsLayout>Simple text content</ResultsLayout>);

      expect(screen.getByText("Simple text content")).toBeInTheDocument();
    });

    it("should render with React fragments", () => {
      render(
        <ResultsLayout>
          <>
            <div>Fragment child 1</div>
            <div>Fragment child 2</div>
          </>
        </ResultsLayout>,
      );

      expect(screen.getByText("Fragment child 1")).toBeInTheDocument();
      expect(screen.getByText("Fragment child 2")).toBeInTheDocument();
    });

    it("should maintain consistent footer across different content", () => {
      const { rerender } = render(
        <ResultsLayout>
          <div>Content 1</div>
        </ResultsLayout>,
      );

      expect(screen.getByText(/© 2023 CV Skills App/i)).toBeInTheDocument();

      rerender(
        <ResultsLayout>
          <div>Content 2</div>
        </ResultsLayout>,
      );

      expect(screen.getByText(/© 2023 CV Skills App/i)).toBeInTheDocument();
    });
  });

  describe("Comparison with MainLayout", () => {
    it("should have different footer text than MainLayout", () => {
      render(
        <ResultsLayout>
          <div>Content</div>
        </ResultsLayout>,
      );

      expect(screen.getByText(/© 2023 CV Skills App/i)).toBeInTheDocument();
      expect(
        screen.queryByText(/© 2023 CV Skills Extractor/i),
      ).not.toBeInTheDocument();
    });

    it("should be simpler than MainLayout (no header)", () => {
      const { container } = render(
        <ResultsLayout>
          <div>Content</div>
        </ResultsLayout>,
      );

      const header = container.querySelector("header");
      expect(header).not.toBeInTheDocument();
    });
  });
});
