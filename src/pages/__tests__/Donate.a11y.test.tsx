import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { describe, expect, it, vi } from "vitest";
import Donate from "../Donate";

vi.mock("@/components/Header", () => ({ default: () => <header /> }));
vi.mock("@/components/Footer", () => ({ default: () => <footer /> }));

const renderDonate = () =>
  render(
    <HelmetProvider>
      <MemoryRouter>
        <Donate />
      </MemoryRouter>
    </HelmetProvider>,
  );

describe("Donate accessibility (full-check item 7)", () => {
  it("frequency radiogroup uses roving tabindex and arrow keys move selection and focus", () => {
    renderDonate();
    const oneTime = screen.getByRole("radio", { name: /one-time/i });
    const monthly = screen.getByRole("radio", { name: /monthly/i });

    expect(oneTime).toHaveAttribute("aria-checked", "true");
    expect(oneTime).toHaveAttribute("tabindex", "0");
    expect(monthly).toHaveAttribute("tabindex", "-1");

    oneTime.focus();
    fireEvent.keyDown(oneTime, { key: "ArrowRight" });
    expect(monthly).toHaveAttribute("aria-checked", "true");
    expect(monthly).toHaveAttribute("tabindex", "0");
    expect(oneTime).toHaveAttribute("tabindex", "-1");
    expect(monthly).toHaveFocus();

    fireEvent.keyDown(monthly, { key: "ArrowRight" });
    expect(oneTime).toHaveAttribute("aria-checked", "true");
    expect(oneTime).toHaveFocus();

    fireEvent.keyDown(oneTime, { key: "End" });
    expect(monthly).toHaveAttribute("aria-checked", "true");
    expect(monthly).toHaveFocus();

    fireEvent.keyDown(monthly, { key: "Home" });
    expect(oneTime).toHaveAttribute("aria-checked", "true");
    expect(oneTime).toHaveFocus();
  });

  it("amount presets are a group labelled by the Amount heading", () => {
    renderDonate();
    const group = screen.getByRole("group", { name: /amount/i });
    expect(group).toContainElement(screen.getByRole("button", { name: "£50" }));
  });

  it("custom amount error is aria-linked to the input", () => {
    renderDonate();
    const input = screen.getByLabelText(/custom donation amount/i);
    expect(input).not.toHaveAttribute("aria-describedby");

    fireEvent.change(input, { target: { value: "0" } });
    const error = screen.getByRole("alert");
    expect(error).toHaveTextContent(/between £1 and/i);
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input.getAttribute("aria-describedby")).toBe(error.id);
    expect(error.id).not.toBe("");

    fireEvent.change(input, { target: { value: "25" } });
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    expect(input).not.toHaveAttribute("aria-describedby");
  });
});
