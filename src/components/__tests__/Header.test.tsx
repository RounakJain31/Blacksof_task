import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { Header } from "../Header";

describe("Header", () => {
  it("renders brand and nav", () => {
    render(<Header />);
    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByLabelText(/go to home/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /toggle navigation/i })).toBeInTheDocument();
  });
});
