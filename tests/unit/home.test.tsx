import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import Home from "@/app/page";
import { publishedTools } from "@/tools/registry";

// The hero search navigates with useRouter() on submit, which needs an app
// router context jsdom doesn't provide on its own.
vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn() }),
}));

// jsdom has no IntersectionObserver (Motion's whileInView and the tool
// sphere's lazy loader use it) - a no-op stand-in is enough here.
class NoopObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}
vi.stubGlobal("IntersectionObserver", NoopObserver);

describe("Home page", () => {
  it("has exactly one H1, the PRD headline", () => {
    render(<Home />);
    const h1s = screen.getAllByRole("heading", { level: 1 });
    expect(h1s).toHaveLength(1);
    expect(h1s[0]).toHaveTextContent(/free pdf, image and file converters that work in your browser/i);
  });

  it("search finds a published tool and shows a no-results state", () => {
    render(<Home />);
    const box = screen.getByRole("combobox", { name: /search tools/i });
    fireEvent.change(box, { target: { value: "heic" } });
    const list = screen.getByRole("listbox", { name: /matching tools/i });
    expect(within(list).getAllByRole("option")[0]).toHaveTextContent("HEIC to");
    fireEvent.change(box, { target: { value: "zzzz-nothing" } });
    expect(screen.getByText(/no tool matches/i)).toBeInTheDocument();
  });

  it("only links to tools that are actually published", () => {
    render(<Home />);
    // next/link drops the trailing slash in jsdom, so compare without it.
    const strip = (href: string) => href.replace(/\/$/, "");
    const published = new Set(publishedTools().map((tool) => `/${tool.slug}`));
    const reserved = ["", "/tools", "/contact", "/about"];
    for (const link of screen.getAllByRole("link")) {
      const href = strip(link.getAttribute("href") ?? "");
      if (href.startsWith("/tools/#") || href.startsWith("mailto:") || href.startsWith("#")) continue;
      expect(published.has(href) || reserved.includes(href), `unexpected link ${href}`).toBe(true);
    }
  });

  it("states the free / no sign-up / on-device promise and has the FAQ", () => {
    render(<Home />);
    expect(screen.getAllByText(/no sign-up/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/processed on your device/i).length).toBeGreaterThan(0);
    expect(screen.getByRole("button", { name: /are my files uploaded anywhere/i })).toBeInTheDocument();
  });

  it("tool tabs filter the grid to one category", async () => {
    render(<Home />);
    fireEvent.click(screen.getByRole("tab", { name: /^pdf/i }));
    const panel = screen.getByRole("tabpanel");
    expect(within(panel).getByRole("link", { name: /merge pdf/i })).toBeInTheDocument();
    await waitFor(() => expect(within(panel).queryByRole("link", { name: /jpg to png/i })).not.toBeInTheDocument());
  });
});
