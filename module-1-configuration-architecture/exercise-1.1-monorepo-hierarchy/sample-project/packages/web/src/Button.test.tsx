import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import Button from "./Button";

describe("Button", () => {
  it("renders with the correct label", () => {
    render(<Button label="Click me" onClick={() => {}} />);
    expect(screen.getByText("Click me")).toBeInTheDocument();
  });

  it("calls onClick when clicked", () => {
    const handleClick = jest.fn();
    render(<Button label="Click me" onClick={handleClick} />);
    fireEvent.click(screen.getByText("Click me"));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("does not call onClick when disabled", () => {
    const handleClick = jest.fn();
    render(<Button label="Click me" onClick={handleClick} disabled />);
    fireEvent.click(screen.getByText("Click me"));
    expect(handleClick).not.toHaveBeenCalled();
  });

  it("applies the correct variant class", () => {
    const { container } = render(
      <Button label="Danger" onClick={() => {}} variant="danger" />
    );
    expect(container.firstChild).toHaveClass("danger");
  });

  it("applies the correct size class", () => {
    const { container } = render(
      <Button label="Large" onClick={() => {}} size="large" />
    );
    expect(container.firstChild).toHaveClass("large");
  });

  it("defaults to primary variant and medium size", () => {
    const { container } = render(
      <Button label="Default" onClick={() => {}} />
    );
    expect(container.firstChild).toHaveClass("primary");
    expect(container.firstChild).toHaveClass("medium");
  });
});
