import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import FileSelector from "../../components/FileSelector";

describe("FileSelector Component", () => {
  const mockOnFileSelect = jest.fn();

  beforeEach(() => {
    mockOnFileSelect.mockClear();
  });

  describe("Rendering", () => {
    it("should render file input correctly", () => {
      render(<FileSelector onFileSelect={mockOnFileSelect} />);

      const fileInput = document.querySelector('input[type="file"]');
      expect(fileInput).toBeInTheDocument();
    });

    it("should accept only PDF files", () => {
      render(<FileSelector onFileSelect={mockOnFileSelect} />);

      const fileInput = document.querySelector(
        'input[type="file"]',
      ) as HTMLInputElement;
      expect(fileInput).toHaveAttribute("accept", ".pdf");
    });
  });

  describe("File Selection", () => {
    it("should display selected file name when file is selected", () => {
      render(<FileSelector onFileSelect={mockOnFileSelect} />);

      const file = new File(["dummy content"], "test-cv.pdf", {
        type: "application/pdf",
      });
      const fileInput = document.querySelector(
        'input[type="file"]',
      ) as HTMLInputElement;

      fireEvent.change(fileInput, { target: { files: [file] } });

      expect(
        screen.getByText(/Selected file: test-cv.pdf/i),
      ).toBeInTheDocument();
    });

    it("should call onFileSelect callback when file is selected", () => {
      render(<FileSelector onFileSelect={mockOnFileSelect} />);

      const file = new File(["dummy content"], "resume.pdf", {
        type: "application/pdf",
      });
      const fileInput = document.querySelector(
        'input[type="file"]',
      ) as HTMLInputElement;

      fireEvent.change(fileInput, { target: { files: [file] } });

      expect(mockOnFileSelect).toHaveBeenCalledTimes(1);
      expect(mockOnFileSelect).toHaveBeenCalledWith(file);
    });

    it("should handle no file selected state", () => {
      render(<FileSelector onFileSelect={mockOnFileSelect} />);

      const fileInput = document.querySelector(
        'input[type="file"]',
      ) as HTMLInputElement;
      fireEvent.change(fileInput, { target: { files: [] } });

      expect(mockOnFileSelect).toHaveBeenCalledWith(null);
      expect(screen.queryByText(/Selected file:/i)).not.toBeInTheDocument();
    });
  });

  describe("Edge Cases", () => {
    it("should handle file deselection", () => {
      render(<FileSelector onFileSelect={mockOnFileSelect} />);

      const fileInput = document.querySelector(
        'input[type="file"]',
      ) as HTMLInputElement;

      // Select a file
      const file = new File(["content"], "cv.pdf", { type: "application/pdf" });
      fireEvent.change(fileInput, { target: { files: [file] } });
      expect(screen.getByText(/Selected file: cv.pdf/i)).toBeInTheDocument();

      // Deselect file
      fireEvent.change(fileInput, { target: { files: [] } });
      expect(screen.queryByText(/Selected file:/i)).not.toBeInTheDocument();
    });

    it("should handle multiple file selections by only accepting the first file", () => {
      render(<FileSelector onFileSelect={mockOnFileSelect} />);

      const file1 = new File(["content1"], "cv1.pdf", {
        type: "application/pdf",
      });
      const file2 = new File(["content2"], "cv2.pdf", {
        type: "application/pdf",
      });
      const fileInput = document.querySelector(
        'input[type="file"]',
      ) as HTMLInputElement;

      fireEvent.change(fileInput, { target: { files: [file1, file2] } });

      expect(mockOnFileSelect).toHaveBeenCalledWith(file1);
      expect(screen.getByText(/Selected file: cv1.pdf/i)).toBeInTheDocument();
    });
  });
});
