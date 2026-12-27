// @vitest-environment jsdom
import React from "react";
import { it, vi, expect, afterEach } from "vitest";
import {
  render,
  screen,
  fireEvent,
  cleanup,
  within,
} from "@testing-library/react";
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

it.each(["0", "1", "2", "3"])(
  "exits demo role %s and clears its checkout",
  (role) => {
    const reload = vi.fn();
    vi.stubGlobal("location", { pathname: "/", reload });
    try {
      sessionStorage.klbRole = role;
      sessionStorage.cart = JSON.stringify({ m0: 2 });
      sessionStorage.klbResume = '{"cart":true}';
      render(<App />);
      if (role === "0") {
        fireEvent.click(screen.getByText("Demo · Guest"));
        fireEvent.click(
          within(screen.getByRole("dialog")).getByText("Exit demo"),
        );
      } else {
        fireEvent.click(screen.getByText("Exit demo"));
      }
      expect(localStorage.klbMode).toBe("live");
      expect(sessionStorage.klbSignIn).toBe("1");
      for (const key of ["cart", "klbResume", "klbRole"])
        expect(sessionStorage.getItem(key)).toBeNull();
      expect(reload).toHaveBeenCalledOnce();
    } finally {
      localStorage.klbMode = "demo";
      vi.unstubAllGlobals();
    }
  },
);

it("lists all dining categories and keeps service selection at checkout", async () => {
  render(<App />);
  fireEvent.click(screen.getByText("Dine-in"));
  fireEvent.click(screen.getByText("Categories"));
  const dialog = within(screen.getByRole("dialog"));
  expect(dialog.getAllByRole("button").length).toBe(18);
  fireEvent.click(dialog.getByText("Hot Beverages"));
  fireEvent.click(screen.getAllByText("Add")[0]);
  fireEvent.click(screen.getByText(/View cart/));
  expect(screen.getByLabelText("Service").value).toBe("Dine-in");
  expect(screen.getByLabelText("Table number")).toBeTruthy();
});
it("lets managers create a sample staff profile without storing passwords", async () => {
  sessionStorage.klbRole = "3";
  render(<App />);
  fireEvent.click(screen.getByText("People"));
  fireEvent.click(screen.getByText("Create staff account"));
  fireEvent.change(screen.getByLabelText("Full name"), {
    target: { value: "Front desk two" },
  });
  fireEvent.change(screen.getByLabelText("Mobile number"), {
    target: { value: "+91 9000000001" },
  });
  fireEvent.click(screen.getByText("Add demo profile"));
  expect(await screen.findByText("Front desk two")).toBeTruthy();
  expect(screen.getByText("9000000001")).toBeTruthy();
});
