// @vitest-environment jsdom
import React from "react";
import { it, vi, expect, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
window.scrollTo = vi.fn();
localStorage.klbMode = "demo";
const { App } = await import("../src/main");
afterEach(() => {
  cleanup();
  localStorage.removeItem("klbExample");
  sessionStorage.clear();
});
it("reserves a room and shows the confirmation", async () => {
  render(<App />);
  fireEvent.click(screen.getByText("Browse rooms"));
  fireEvent.click(screen.getAllByText("Reserve")[0]);
  fireEvent.change(screen.getByLabelText("Mobile number"), {
    target: { value: "9000000000" },
  });
  fireEvent.click(screen.getByText(/Confirm booking/));
  expect(await screen.findByText("Confirmed")).toBeTruthy();
});
it("places a pickup order", async () => {
  render(<App />);
  fireEvent.click(screen.getAllByText("Add")[0]);
  fireEvent.click(screen.getByLabelText("Cart"));
  fireEvent.change(screen.getByLabelText("Service"), {
    target: { value: "Pickup" },
  });
  fireEvent.change(screen.getByLabelText("Mobile number"), {
    target: { value: "9000000000" },
  });
  fireEvent.click(screen.getByText(/Place order/));
  expect(await screen.findByText("New")).toBeTruthy();
});
it("opens the manager dashboard and edits a dish", async () => {
  sessionStorage.klbRole = "3";
  render(<App />);
  expect(screen.getByText("New orders")).toBeTruthy();
  fireEvent.click(screen.getByText("Catalog"));
  fireEvent.click(screen.getByText("Coffee/Tea"));
  fireEvent.change(screen.getByLabelText("price"), { target: { value: "40" } });
  fireEvent.click(screen.getByText("Save changes"));
  expect(await screen.findByText("Saved")).toBeTruthy();
  expect(
    JSON.parse(localStorage.klbExample).items.find(
      (i) => i.name === "Coffee/Tea",
    ).price,
  ).toBe(40);
});
