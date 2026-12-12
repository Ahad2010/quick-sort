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

describe("Home (temporary all-tools list page)", () => {
  it("shows the heading and tagline", () => {
    render(<Home />);
    expect(
      screen.getByRole("heading", { name: /free file tools, right in your browser/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/pick a tool below/i)).toBeInTheDocument();
  });

  it("shows the Quick Sort logo", () => {
    render(<Home />);
    expect(screen.getByAltText("Quick Sort")).toBeInTheDocument();
  });

  it("links to every published tool", () => {
    render(<Home />);
    expect(screen.getByRole("link", { name: /jpg to png/i })).toHaveAttribute(
      "href",
      "/jpg-to-png",
    );
    expect(screen.getByRole("link", { name: /png to jpg/i })).toHaveAttribute(
      "href",
      "/png-to-jpg",
    );
  });
});
