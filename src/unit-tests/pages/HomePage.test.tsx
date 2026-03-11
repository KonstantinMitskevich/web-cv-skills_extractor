import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
import { Router } from "react-router-dom";
import { createMemoryHistory } from "history";
import HomePage from "../../pages/HomePage";

// Mock fetch globally
global.fetch = jest.fn();

describe("HomePage Component", () => {
  let history: any;

  beforeEach(() => {
    history = createMemoryHistory();
    (global.fetch as jest.Mock).mockClear();
  });

  const renderWithRouter = (component: React.ReactElement) => {
    return render(<Router history={history}>{component}</Router>);
  };

  describe("Rendering", () => {
    it("should render page with heading", () => {
      renderWithRouter(<HomePage />);

      expect(
        screen.getByRole("heading", { name: /select your cv/i }),
      ).toBeInTheDocument();
    });

    it("should render FileSelector component", () => {
      renderWithRouter(<HomePage />);

      const fileInput = document.querySelector('input[type="file"]');
      expect(fileInput).toBeInTheDocument();
    });

    it("should render SendButton component", () => {
      renderWithRouter(<HomePage />);

      const sendButton = screen.getByRole("button", { name: /send cv/i });
      expect(sendButton).toBeInTheDocument();
    });

    it("should render within MainLayout", () => {
      renderWithRouter(<HomePage />);

      // MainLayout contains header with CV Skills Extractor
      expect(
        screen.getByRole("heading", { name: /cv skills extractor/i }),
      ).toBeInTheDocument();
    });
  });

  describe("File Selection", () => {
    it("should have SendButton disabled when no file is selected", () => {
      renderWithRouter(<HomePage />);

      const sendButton = screen.getByRole("button", { name: /send cv/i });
      expect(sendButton).toBeDisabled();
    });

    it("should enable SendButton when file is selected", () => {
      renderWithRouter(<HomePage />);

      const file = new File(["content"], "test.pdf", {
        type: "application/pdf",
      });
      const fileInput = document.querySelector(
        'input[type="file"]',
      ) as HTMLInputElement;

      fireEvent.change(fileInput, { target: { files: [file] } });

      const sendButton = screen.getByRole("button", { name: /send cv/i });
      expect(sendButton).not.toBeDisabled();
    });
  });

  describe("API Integration", () => {
    it("should make API call when SendButton is clicked with file selected", async () => {
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => ({ skills: ["JavaScript", "React"] }),
      });

      renderWithRouter(<HomePage />);

      const file = new File(["content"], "cv.pdf", { type: "application/pdf" });
      const fileInput = document.querySelector(
        'input[type="file"]',
      ) as HTMLInputElement;

      fireEvent.change(fileInput, { target: { files: [file] } });

      const sendButton = screen.getByRole("button", { name: /send cv/i });
      fireEvent.click(sendButton);

      await waitFor(() => {
        expect(global.fetch).toHaveBeenCalledTimes(1);
      });

      expect(global.fetch).toHaveBeenCalledWith(
        "http://localhost:5128/extract-skills",
        expect.objectContaining({
          method: "POST",
          body: expect.any(FormData),
        }),
      );
    });

    it("should navigate to results page on successful API response", async () => {
      const mockSkills = ["Python", "Django", "PostgreSQL"];
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => ({ skills: mockSkills }),
      });

      renderWithRouter(<HomePage />);

      const file = new File(["content"], "cv.pdf", { type: "application/pdf" });
      const fileInput = document.querySelector(
        'input[type="file"]',
      ) as HTMLInputElement;

      fireEvent.change(fileInput, { target: { files: [file] } });

      const sendButton = screen.getByRole("button", { name: /send cv/i });
      fireEvent.click(sendButton);

      await waitFor(() => {
        expect(history.location.pathname).toBe("/results");
      });

      expect(history.location.state).toEqual({ skills: mockSkills });
    });

    it("should handle API failure gracefully", async () => {
      const consoleErrorSpy = jest.spyOn(console, "error").mockImplementation();

      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: false,
        status: 500,
      });

      renderWithRouter(<HomePage />);

      const file = new File(["content"], "cv.pdf", { type: "application/pdf" });
      const fileInput = document.querySelector(
        'input[type="file"]',
      ) as HTMLInputElement;

      fireEvent.change(fileInput, { target: { files: [file] } });

      const sendButton = screen.getByRole("button", { name: /send cv/i });
      fireEvent.click(sendButton);

      await waitFor(() => {
        expect(consoleErrorSpy).toHaveBeenCalledWith("Failed to send CV");
      });

      // Should not navigate on error
      expect(history.location.pathname).toBe("/");

      consoleErrorSpy.mockRestore();
    });

    it("should not make API call when no file is selected", async () => {
      renderWithRouter(<HomePage />);

      const sendButton = screen.getByRole("button", { name: /send cv/i });

      // Button should be disabled, but try to click anyway
      expect(sendButton).toBeDisabled();

      expect(global.fetch).not.toHaveBeenCalled();
    });
  });

  describe("State Changes", () => {
    it("should update state when file is selected", () => {
      renderWithRouter(<HomePage />);

      const file = new File(["content"], "test.pdf", {
        type: "application/pdf",
      });
      const fileInput = document.querySelector(
        'input[type="file"]',
      ) as HTMLInputElement;

      fireEvent.change(fileInput, { target: { files: [file] } });

      expect(screen.getByText(/Selected file: test.pdf/i)).toBeInTheDocument();
    });

    it("should handle file deselection", () => {
      renderWithRouter(<HomePage />);

      const fileInput = document.querySelector(
        'input[type="file"]',
      ) as HTMLInputElement;

      // Select a file
      const file = new File(["content"], "cv.pdf", { type: "application/pdf" });
      fireEvent.change(fileInput, { target: { files: [file] } });

      let sendButton = screen.getByRole("button", { name: /send cv/i });
      expect(sendButton).not.toBeDisabled();

      // Deselect file
      fireEvent.change(fileInput, { target: { files: [] } });

      sendButton = screen.getByRole("button", { name: /send cv/i });
      expect(sendButton).toBeDisabled();
    });
  });

  describe("Edge Cases", () => {
    it("should handle network errors", async () => {
      const consoleErrorSpy = jest.spyOn(console, "error").mockImplementation();

      (global.fetch as jest.Mock).mockRejectedValueOnce(
        new Error("Network error"),
      );

      renderWithRouter(<HomePage />);

      const file = new File(["content"], "cv.pdf", { type: "application/pdf" });
      const fileInput = document.querySelector(
        'input[type="file"]',
      ) as HTMLInputElement;

      fireEvent.change(fileInput, { target: { files: [file] } });

      const sendButton = screen.getByRole("button", { name: /send cv/i });

      fireEvent.click(sendButton);

      await waitFor(() => {
        expect(global.fetch).toHaveBeenCalledTimes(1);
        expect(consoleErrorSpy).toHaveBeenCalledWith("Failed to send CV");
      });

      expect(history.location.pathname).toBe("/");

      consoleErrorSpy.mockRestore();
    });
  });
});
