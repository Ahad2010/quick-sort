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

describe("Home (temporary coming-soon page)", () => {
  it("shows the coming-soon message and tagline", () => {
    render(<Home />);
    expect(screen.getByRole("heading", { name: /coming soon/i })).toBeInTheDocument();
    expect(
      screen.getByText(/Everything you need, all in one place\./i),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Free PDF and file converters that work in your browser\./i),
    ).toBeInTheDocument();
  });

  it("shows the Quick Sort logo", () => {
    render(<Home />);
    expect(screen.getByAltText("Quick Sort")).toBeInTheDocument();
  });
});
