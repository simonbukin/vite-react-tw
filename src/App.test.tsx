import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import App from "./App";

test("renders hello", () => {
  render(<App />);
  expect(screen.getByText("Hello")).toBeInTheDocument();
});
