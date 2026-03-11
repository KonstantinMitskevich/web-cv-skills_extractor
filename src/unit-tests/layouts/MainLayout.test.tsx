import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import MainLayout from "../../layouts/MainLayout";

describe("MainLayout Component", () => {
  describe("Rendering", () => {
    it("should render header with app title", () => {
      render(
        <MainLayout>
          <div>Test Content</div>
        </MainLayout>,
      );

      expect(
        screen.getByRole("heading", { name: /cv skills extractor/i }),
      ).toBeInTheDocument();
    });

    it("should render footer with copyright", () => {
      render(
        <MainLayout>
          <div>Test Content</div>
        </MainLayout>,
      );

      expect(
        screen.getByText(/© 2023 CV Skills Extractor/i),
      ).toBeInTheDocument();
    });

    it("should render children content", () => {
      render(
        <MainLayout>
          <div data-testid="test-content">Test Content</div>
        </MainLayout>,
      );

      expect(screen.getByTestId("test-content")).toBeInTheDocument();
      expect(screen.getByText("Test Content")).toBeInTheDocument();
    });
  });

  describe("Layout Structure", () => {
    it("should have correct semantic HTML structure", () => {
      const { container } = render(
        <MainLayout>
          <div>Content</div>
        </MainLayout>,
      );

      const header = container.querySelector("header");
      const main = container.querySelector("main");
      const footer = container.querySelector("footer");

      expect(header).toBeInTheDocument();
      expect(main).toBeInTheDocument();
      expect(footer).toBeInTheDocument();
    });

    it("should render children inside main element", () => {
      const { container } = render(
        <MainLayout>
          <div data-testid="content">Page Content</div>
        </MainLayout>,
      );

      const main = container.querySelector("main");
      const content = screen.getByTestId("content");

      expect(main).toContainElement(content);
    });
  });

  describe("Children Rendering", () => {
    it("should render multiple children elements", () => {
      render(
        <MainLayout>
          <div data-testid="child1">Child 1</div>
          <div data-testid="child2">Child 2</div>
          <div data-testid="child3">Child 3</div>
        </MainLayout>,
      );

      expect(screen.getByTestId("child1")).toBeInTheDocument();
      expect(screen.getByTestId("child2")).toBeInTheDocument();
      expect(screen.getByTestId("child3")).toBeInTheDocument();
    });

    it("should render complex child components", () => {
      render(
        <MainLayout>
          <div>
            <h2>Page Title</h2>
            <p>Page content</p>
            <button>Action Button</button>
          </div>
        </MainLayout>,
      );

      expect(
        screen.getByRole("heading", { name: /page title/i }),
      ).toBeInTheDocument();
      expect(screen.getByText("Page content")).toBeInTheDocument();
      expect(
        screen.getByRole("button", { name: /action button/i }),
      ).toBeInTheDocument();
    });

    it("should handle empty children", () => {
      render(<MainLayout>{null}</MainLayout>);

      expect(
        screen.getByRole("heading", { name: /cv skills extractor/i }),
      ).toBeInTheDocument();
      expect(
        screen.getByText(/© 2023 CV Skills Extractor/i),
      ).toBeInTheDocument();
    });
  });

  describe("Edge Cases", () => {
    it("should render with string children", () => {
      render(<MainLayout>Simple text content</MainLayout>);

      expect(screen.getByText("Simple text content")).toBeInTheDocument();
    });

    it("should render with React fragments", () => {
      render(
        <MainLayout>
          <>
            <div>Fragment child 1</div>
            <div>Fragment child 2</div>
          </>
        </MainLayout>,
      );

      expect(screen.getByText("Fragment child 1")).toBeInTheDocument();
      expect(screen.getByText("Fragment child 2")).toBeInTheDocument();
    });
  });
});
