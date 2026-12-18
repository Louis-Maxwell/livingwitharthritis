import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import PetShareLink from "./PetShareLink";

const originalClipboard = Object.getOwnPropertyDescriptor(navigator, "clipboard");
const originalShare = Object.getOwnPropertyDescriptor(navigator, "share");
afterEach(() => {
  if (originalClipboard) Object.defineProperty(navigator, "clipboard", originalClipboard);
  else Reflect.deleteProperty(navigator, "clipboard");
  if (originalShare) Object.defineProperty(navigator, "share", originalShare);
  else Reflect.deleteProperty(navigator, "share");
});

describe("PetShareLink", () => {
  it.each([
    ["/pets", "Copy page link"],
    ["/pets/arthritis-in-dogs", "Copy guide link"],
  ])("copies the production canonical URL for %s", async (path, label) => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText } });
    render(<PetShareLink path={path} title="Pet arthritis" />);
    fireEvent.click(screen.getByRole("button", { name: `${label}: Pet arthritis` }));
    expect(writeText).toHaveBeenCalledExactlyOnceWith(`https://livingwitharthritis.org.uk${path}`);
    expect(await screen.findByText("Link copied", { selector: "span[role=status]" })).toBeTruthy();
  });

  it("shows and selects the same URL when a device denies clipboard access", async () => {
    const writeText = vi.fn().mockRejectedValue(new Error("Permission denied"));
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText } });
    render(<PetShareLink path="/pets/arthritis-in-dogs" title="Dogs" card />);
    fireEvent.click(screen.getByRole("button", { name: "Copy guide link: Dogs" }));
    const field = await screen.findByRole<HTMLInputElement>("textbox", { name: "Link to Dogs" });
    expect(field.value).toBe("https://livingwitharthritis.org.uk/pets/arthritis-in-dogs");
    expect(document.activeElement).toBe(field);
    expect(field.selectionEnd).toBe(field.value.length);
  });

  it("passes the specific guide URL to native sharing without firing any external action itself", () => {
    const share = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "share", { configurable: true, value: share });
    render(<PetShareLink path="/pets/arthritis-in-dogs" title="Dogs" />);
    expect(share).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Share: Dogs" }));
    expect(share).toHaveBeenCalledExactlyOnceWith({ title: "Dogs", url: "https://livingwitharthritis.org.uk/pets/arthritis-in-dogs" });
  });
});
