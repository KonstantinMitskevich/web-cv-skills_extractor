import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import SendButton from "../../components/SendButton";

describe("SendButton Component", () => {
  const mockOnSend = jest.fn();

  beforeEach(() => {
    mockOnSend.mockClear();
  });

  describe("Rendering", () => {
    it("should render button with correct text", () => {
      render(<SendButton onSend={mockOnSend} />);

      const button = screen.getByRole("button", { name: /send cv/i });
      expect(button).toBeInTheDocument();
    });

    it("should render as enabled by default", () => {
      render(<SendButton onSend={mockOnSend} />);

      const button = screen.getByRole("button", { name: /send cv/i });
      expect(button).not.toBeDisabled();
    });
  });

  describe("Props Validation", () => {
    it("should be disabled when disabled prop is true", () => {
      render(<SendButton onSend={mockOnSend} disabled={true} />);

      const button = screen.getByRole("button", { name: /send cv/i });
      expect(button).toBeDisabled();
    });

    it("should be enabled when disabled prop is false", () => {
      render(<SendButton onSend={mockOnSend} disabled={false} />);

      const button = screen.getByRole("button", { name: /send cv/i });
      expect(button).not.toBeDisabled();
    });

    it("should be enabled when disabled prop is undefined", () => {
      render(<SendButton onSend={mockOnSend} />);

      const button = screen.getByRole("button", { name: /send cv/i });
      expect(button).not.toBeDisabled();
    });
  });

  describe("User Interactions", () => {
    it("should call onSend when clicked and enabled", () => {
      render(<SendButton onSend={mockOnSend} disabled={false} />);

      const button = screen.getByRole("button", { name: /send cv/i });
      fireEvent.click(button);

      expect(mockOnSend).toHaveBeenCalledTimes(1);
    });

    it("should not call onSend when clicked and disabled", () => {
      render(<SendButton onSend={mockOnSend} disabled={true} />);

      const button = screen.getByRole("button", { name: /send cv/i });
      fireEvent.click(button);

      expect(mockOnSend).not.toHaveBeenCalled();
    });

    it("should handle multiple clicks", () => {
      render(<SendButton onSend={mockOnSend} />);

      const button = screen.getByRole("button", { name: /send cv/i });
      fireEvent.click(button);
      fireEvent.click(button);
      fireEvent.click(button);

      expect(mockOnSend).toHaveBeenCalledTimes(3);
    });
  });

  describe("Edge Cases", () => {
    it("should handle rapid clicks", () => {
      render(<SendButton onSend={mockOnSend} />);

      const button = screen.getByRole("button", { name: /send cv/i });

      for (let i = 0; i < 10; i++) {
        fireEvent.click(button);
      }

      expect(mockOnSend).toHaveBeenCalledTimes(10);
    });
  });
});
