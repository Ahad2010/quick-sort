import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import Home from "@/app/page";

// Home renders the MicroSlats WebGL hero background, which needs a real
// GPU context (covered by the Playwright e2e suite, not jsdom). Stub "ogl"
// so the unit test can check the actual page content instead.
vi.mock("ogl", () => {
  class Stub {}
  return {
    Renderer: class {
      gl = {
        canvas: document.createElement("canvas"),
        getExtension: () => null,
      };
      isWebgl2 = false;
      dpr = 1;
      setSize() {}
      render() {}
    },
    Program: Stub,
    Mesh: Stub,
    Triangle: Stub,
    RenderTarget: Stub,
    Texture: Stub,
  };
});

// The hero search box navigates with useRouter() on submit, which needs an
// app router context jsdom doesn't provide on its own.
vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn() }),
}));

describe("Home (intro + pendulum hero)", () => {
  it("has one real H1 describing the site", () => {
    render(<Home />);
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /free pdf, image and file tools/i,
      }),
    ).toBeInTheDocument();
  });

  it("shows the tool search box and explore links", () => {
    render(<Home />);
    expect(screen.getByRole("searchbox", { name: /search tools/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /explore tools/i })).toHaveAttribute("href", "/tools");
  });

  it("links a popular-tool chip to a real published tool page", () => {
    render(<Home />);
    expect(screen.getByRole("link", { name: "JPG to PNG" })).toHaveAttribute("href", "/jpg-to-png");
  });

  it("states the free/no sign-up/no upload promise", () => {
    render(<Home />);
    expect(screen.getByText(/no uploads/i)).toBeInTheDocument();
    expect(screen.getByText(/no sign-up/i)).toBeInTheDocument();
  });
});
