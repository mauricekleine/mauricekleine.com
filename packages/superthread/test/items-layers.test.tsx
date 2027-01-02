import type { ToastManagerAddOptions } from "@base-ui/react/toast";
import { afterEach, describe, expect, test } from "bun:test";
import { Window as FrameWindow } from "happy-dom";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { act, type ReactNode, type Ref } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { Button } from "@/components/superthread/ui/button";
import * as dialogItem from "@/components/superthread/ui/dialog";
import { fleet } from "@/components/superthread/lib/fleet";
import { FleetRail } from "@/components/superthread/ui/fleet-rail";
import { Icon, StatusGlyph } from "@/components/superthread/ui/glyphs";
import * as s from "@/components/superthread/ui/sidebar";
import * as toastItem from "@/components/superthread/ui/toast";
import { catalog } from "../items/catalog.ts";

// The layers and frames: dialog, toast, sidebar and the fleet rail. The dialog popup and the toasts are portaled, so
// they render through react-dom/client into happy-dom (GATE.md build ruling 5); everything else renders with
// renderToString. The package's test preload owns the DOM and act()'s globals: it registers happy-dom before any test
// file loads, because Base UI picks its layout effect on import by whether a document exists, and Bun shares that
// module across files. This file registers nothing; it cleans up each render it mounts.

const root = join(import.meta.dir, "..");
const read = (rel: string) => readFileSync(join(root, rel), "utf8");

const ITEMS = ["dialog", "toast", "sidebar", "fleet-rail"] as const;
type Item = (typeof ITEMS)[number];
const source = (name: Item) => read(`items/ui/${name}.tsx`);
const upstream = (name: string) =>
  (JSON.parse(read(`upstream/base-nova/${name}.json`)) as { files: { content: string }[] }).files[0]!.content;

const details = JSON.parse(read("tokens/details.json")) as { DETAILS: { key: string }[] };
const DETAIL_UTILITIES = new Set(details.DETAILS.map((d) => `texture-${d.key}`));
// The five places' utilities belong to no component and claim nothing.
const exempt = (utility: string) => utility === "texture-ramp" || utility.startsWith("texture-line-");
const claim = (name: Item) => {
  const texture = catalog.find((item) => item.name === name)?.texture;
  return texture ? [`texture-${texture}`] : [];
};
const LIFT: Partial<Record<Item, string>> = {
  dialog: "[--contact-lift:var(--elevation-sheet-rake)]",
  toast: "[--contact-lift:var(--elevation-leaf-rake)]",
};

const exportsOf = (code: string) =>
  [
    ...[...code.matchAll(/export\s*\{([^}]*)\}/g)].flatMap(([, names]) =>
      names!
        .split(",")
        .map((n) => n.trim())
        .filter(Boolean),
    ),
    ...[...code.matchAll(/export\s+function\s+(\w+)/g)].map(([, name]) => name!),
  ].sort();
const slotsOf = (code: string) =>
  new Set([...code.matchAll(/data-slot="([^"]+)"|\bslot:\s*"([^"]+)"/g)].map(([, a, b]) => (a ?? b)!));

// The names an item exports beyond shadcn's: the toast's own list and icon, for a stack printed somewhere else.
const ADDED: Partial<Record<Item, string[]>> = { toast: ["ToastIcon", "ToastList"] };
const shadcnExports = (name: Item) => [...exportsOf(upstream(name)), ...(ADDED[name] ?? [])].sort();

const ships = fleet.filter((ship) => ship.rail);

describe("the layer sources", () => {
  test("each item names exactly the component detail its catalog entry claims", () => {
    const found = Object.fromEntries(
      ITEMS.map((name) => [
        name,
        [...new Set(source(name).match(/(?<![\w-])texture-[a-z0-9-]+/g) ?? [])].filter((u) => !exempt(u)).sort(),
      ]),
    );
    expect(found).toEqual(Object.fromEntries(ITEMS.map((name) => [name, claim(name)])));
    expect(claim("dialog")).toEqual(["texture-contact"]);
    expect(claim("toast")).toEqual(["texture-contact"]);
    for (const name of ITEMS) for (const utility of claim(name)) expect(DETAIL_UTILITIES.has(utility)).toBe(true);
  });

  test("the dialog lifts by the sheet rake and the toast by the leaf rake, on their own elevations", () => {
    expect(source("dialog")).toContain(LIFT.dialog!);
    expect(source("dialog")).toMatch(/(?<![\w-])shadow-sheet\b/);
    expect(source("toast")).toContain(LIFT.toast!);
    expect(source("toast")).toMatch(/(?<![\w-])shadow-leaf\b/);
    for (const name of ["sidebar", "fleet-rail"] as const) expect(source(name)).not.toContain("--contact-lift");
  });

  test("no item is rounded, names a dark: class, or carries the focus classes the gate rules off", () => {
    const ruled = [
      /(?<![\w-])rounded(?![\w])|(?<![\w-])rounded-/,
      /(?<![\w-])dark:/,
      /(?<![\w-])outline-none\b/,
      /(?<![\w-])outline-hidden\b/,
      /(?<![\w-])ring-/,
      /focus-visible:outline-1\b/,
      /focus-visible:border-ring\b/,
    ];
    const hits = ITEMS.flatMap((name) =>
      ruled.filter((pattern) => pattern.test(source(name))).map((pattern) => `${name}: ${pattern}`),
    );
    expect(hits).toEqual([]);
  });

  test("motion comes from the duration and ease tokens", () => {
    const literal = /\b\d+m?s\b|(?<![\w-])duration-\d|(?<![\w-])ease-(linear|in|out|in-out)\b|cubic-bezier/;
    expect(ITEMS.filter((name) => literal.test(source(name)))).toEqual([]);
  });

  test("no item names a host but superthread's own", () => {
    const hosts = ITEMS.flatMap(
      (name) => source(name).match(/\b(?:[a-z0-9-]+\.)+(?:com|dev|io|net|org|app|wtf|ai)\b/g) ?? [],
    );
    expect([...new Set(hosts)]).toEqual(["superthread.mauricekleine.com"]);
  });

  test("each item marks its root, and keeps shadcn's exports and data-slots", () => {
    for (const name of ITEMS) expect(source(name)).toContain(`data-mk="${name}"`);
    for (const name of ["dialog", "toast", "sidebar"] as const) {
      expect(exportsOf(source(name))).toEqual(shadcnExports(name));
      const mine = slotsOf(source(name));
      expect([...slotsOf(upstream(name))].filter((slot) => !mine.has(slot))).toEqual([]);
    }
    expect(exportsOf(source("fleet-rail"))).toEqual(["FleetRail"]);
  });
});

// ---------------------------------------------------------------------------------------------------------------

type Rendered = { el: Element; classes: string[] };
const classesOf = (el: Element) => (el.getAttribute("class") ?? "").split(/\s+/).filter(Boolean);
const rendered = (scope: ParentNode): Rendered[] =>
  [...scope.querySelectorAll("[class]")].map((el) => ({ el, classes: classesOf(el) }));
// The utility a class applies once its variants are stripped.
const utilityOf = (cls: string) => {
  let depth = 0;
  let start = 0;
  for (let i = 0; i < cls.length; i++) {
    const c = cls[i];
    if (c === "[" || c === "(") depth++;
    else if (c === "]" || c === ")") depth--;
    else if (c === ":" && depth === 0) start = i + 1;
  }
  return cls.slice(start).replace(/^!|!$/g, "");
};
const nullsRing = (scope: ParentNode) =>
  rendered(scope).flatMap(({ el, classes }) =>
    classes
      .filter((c) => ["outline-none", "outline-hidden"].includes(utilityOf(c)))
      .map((c) => `${el.getAttribute("data-slot") ?? el.tagName}: ${c}`),
  );
const textures = (el: Element) => classesOf(el).filter((c) => /^texture-/.test(utilityOf(c)) && !exempt(c));
// The dark scope an element prints in, if any: the nearest element carrying the mode class.
const darkScope = (el: Element | null | undefined) => el?.closest(".dark") ?? null;

function server(node: ReactNode): HTMLElement {
  const host = document.createElement("div");
  host.innerHTML = renderToString(node);
  return host;
}

const mounted: (() => Promise<void>)[] = [];
async function client(node: ReactNode) {
  const host = document.createElement("div");
  document.body.append(host);
  const reactRoot = createRoot(host);
  await act(async () => reactRoot.render(node));
  mounted.push(async () => {
    await act(async () => reactRoot.unmount());
    host.remove();
  });
}

// The path a pixel glyph draws, for comparing an item's icon with the one it names.
const pathOf = (scope: ParentNode | null) => scope?.querySelector("svg path")?.getAttribute("d") ?? null;

// What a reader hears that the item writes for them alone: sr-only text, aria-labels and titles.
const labelsOf = (scope: ParentNode) => [
  ...[...scope.querySelectorAll(".sr-only")].map((el) => el.textContent ?? ""),
  ...[...scope.querySelectorAll("[aria-label]")].map((el) => el.getAttribute("aria-label")!),
  ...[...scope.querySelectorAll("[title]")].map((el) => el.getAttribute("title")!),
];

// The properties a [transition-[...]] class names, and the utilities that set a transition at all.
const transitioned = (classes: string[]) =>
  classes.flatMap((c) => /^transition-\[(.+)\]$/.exec(utilityOf(c))?.[1]?.split(",") ?? []);
const transitions = (classes: string[]) => classes.filter((c) => /^transition(?:-|$)/.test(utilityOf(c)));

// A [clip-path:inset(...)] class as its four insets in percent, top, right, bottom, left, by CSS's shorthand.
const insetOf = (cls: string | undefined) => {
  const values = /\[clip-path:inset\(([^)]*)\)\]$/
    .exec(cls ?? "")?.[1]
    ?.split("_")
    .map((v) => parseFloat(v));
  if (!values) return null;
  const [t = 0, r = t, b = t, l = r] = values;
  return [t, r, b, l];
};
const clipsAway = ([t, r, b, l]: number[]) => r! + l! >= 100 || t! + b! >= 100;
const BAR = "[@media(max-width:900px)]:";

// The size happy-dom gives the window, and a way to change it.
const viewport = (window as unknown as { happyDOM: { setViewport(size: { width: number }): void } }).happyDOM;

const HREFS: Record<string, string> = {
  home: "/",
  ...Object.fromEntries(fleet.map((ship) => [ship.id, `/${ship.id}`])),
};

// An element's accessible name, as far as these cells need: its label, the text it holds, or an image's alt.
const nameOf = (el: Element) =>
  (
    el.getAttribute("aria-label") ??
    (el.textContent?.trim() || [...el.querySelectorAll("img[alt]")].map((img) => img.getAttribute("alt")).join(" "))
  ).trim();

describe("the layers rendered", () => {
  afterEach(async () => {
    for (const done of mounted.splice(0).reverse()) await done();
  });

  test("the fleet rail: every ship and home, the hrefs it is given, one current ship, a name on every cell", () => {
    const dom = server(<FleetRail current="quanta" hrefs={HREFS} markBase="/marks" />);

    const rail = dom.querySelector('nav[aria-label="Fleet"]')!;
    expect(rail).not.toBeNull();
    const home = rail.querySelector('[data-slot="fleet-rail-home"]')!;
    const cells = [...rail.querySelectorAll('[data-slot="fleet-rail-cell"]')];
    expect(cells.map(nameOf)).toEqual(ships.map((ship) => ship.name));
    expect(home.getAttribute("href")).toBe("/");
    expect(cells.map((cell) => cell.getAttribute("href"))).toEqual(ships.map((ship) => HREFS[ship.id]));
    expect([home, ...cells].every((el) => el.tagName === "A")).toBe(true);

    const current = [...dom.querySelectorAll("[aria-current]")];
    expect(current.map((el) => [el.getAttribute("aria-current"), nameOf(el)])).toEqual([["page", "quanta"]]);
    expect([home, ...cells].map(nameOf).every(Boolean)).toBe(true);
    expect(nameOf(home)).toBe("superthread");

    expect(dom.querySelector('[data-mk="fleet-rail"]')).not.toBeNull();
    expect(dom.querySelector('[data-mk="sidebar"]')).toBeNull();
  });

  test("the current cell is neutral on its one plum corner mark, linked or not", () => {
    const dom = server(<FleetRail current="orbit" hrefs={{ ...HREFS, quanta: null }} markBase="/marks" />);
    const unlinked = server(<FleetRail current="orbit" hrefs={{ orbit: null }} markBase="/marks" />);
    for (const scope of [dom, unlinked]) {
      const cell = scope.querySelector('[data-slot="fleet-rail-cell"][aria-current="page"]')!;
      expect(classesOf(cell)).toEqual(expect.arrayContaining(["border-sidebar-border", "after:bg-sidebar-primary"]));
      expect(classesOf(cell).filter((c) => /^(bg-sidebar-accent|border-sidebar-primary)$/.test(c))).toEqual([]);
    }
  });

  test("the skip link is the rail's first stop, off the page until focus lands on it", () => {
    const dom = server(<FleetRail current="orbit" hrefs={HREFS} />);
    const wrapper = dom.querySelector('[data-mk="fleet-rail"]')!;
    const skip = wrapper.firstElementChild!;
    expect(wrapper.querySelector<Element>("a")).toBe(skip);
    expect([skip.tagName, skip.getAttribute("href"), skip.textContent]).toEqual(["A", "#main", "Skip to content"]);
    expect(classesOf(skip)).toEqual(expect.arrayContaining(["absolute", "top-[-100px]", "focus:top-4"]));

    const embedded = server(<FleetRail current="orbit" hrefs={HREFS} skipLink={false} />);
    expect(embedded.querySelector('a[href="#main"]')).toBeNull();
    expect(embedded.querySelector('[data-slot="fleet-rail-frame"]')).not.toBeNull();
  });

  // The roles the dark scope would otherwise reset. Each is the sidebar's own ink, so the frame's current item matches
  // the words beside it in both modes, and the pixels are the browser proof's.
  test("the frame pins the selected role to its words, and focus inside the ship's nav is neutral", () => {
    const dom = server(
      <FleetRail current="orbit" hrefs={HREFS} sidebar={<s.SidebarContent>board</s.SidebarContent>}>
        <main>the board</main>
      </FleetRail>,
    );
    const SELECTED = "[--selected:var(--sidebar-foreground)]!";
    const NEUTRAL_FOCUS = "[--ring:var(--sidebar-foreground)]!";
    const frame = dom.querySelector('[data-slot="fleet-rail-frame"]')!;
    const nav = darkScope(frame.querySelector('[data-slot="sidebar-content"]'))!;
    expect(nav).not.toBe(frame);
    expect(classesOf(frame)).toContain(SELECTED);
    expect(classesOf(nav)).toEqual(expect.arrayContaining([SELECTED, NEUTRAL_FOCUS]));
    expect(classesOf(frame)).not.toContain(NEUTRAL_FOCUS);
  });

  // A hand-built sheet beside the frame sits inside the provider, so a ring set there would reach it and print pale.
  test("the rail's pale ring stops at the frame, so paper beside it keeps the house ink", () => {
    const dom = server(
      <FleetRail current="orbit">
        <div data-testid="paper">hand-built paper</div>
      </FleetRail>,
    );
    const RING = /^\[--ring:/;
    expect(classesOf(dom.querySelector('[data-mk="fleet-rail"]')!).filter((cls) => RING.test(cls))).toEqual([]);
    expect(classesOf(dom.querySelector('[data-slot="fleet-rail-frame"]')!)).toContain("[--ring:var(--sidebar-ring)]!");
    expect(classesOf(dom.querySelector('[data-slot="fleet-rail-skip"]')!)).toContain("[--ring:var(--sidebar-ring)]");
  });

  test("a current nav item prints the selected role: the word, its edge and its square, with no fill", () => {
    const dom = server(
      <s.SidebarProvider>
        <s.Sidebar collapsible="none">
          <s.SidebarMenu>
            <s.SidebarMenuItem>
              <s.SidebarMenuButton isActive>board</s.SidebarMenuButton>
              <s.SidebarMenuAction showOnHover>more</s.SidebarMenuAction>
              <s.SidebarMenuBadge>3</s.SidebarMenuBadge>
              <s.SidebarMenuSub>
                <s.SidebarMenuSubItem>
                  <s.SidebarMenuSubButton isActive href="#">
                    today
                  </s.SidebarMenuSubButton>
                </s.SidebarMenuSubItem>
              </s.SidebarMenuSub>
            </s.SidebarMenuItem>
          </s.SidebarMenu>
        </s.Sidebar>
      </s.SidebarProvider>,
    );
    for (const slot of ["sidebar-menu-button", "sidebar-menu-sub-button"]) {
      const classes = classesOf(dom.querySelector(`[data-slot="${slot}"]`)!);
      expect(classes).toEqual(
        expect.arrayContaining([
          "data-active:border-selected",
          "data-active:text-selected",
          "data-active:before:size-2",
          "data-active:before:bg-selected",
        ]),
      );
      expect(classes.filter((c) => /^data-active:bg-|sidebar-(primary|accent)/.test(c))).toEqual([]);
    }
    for (const slot of ["sidebar-menu-action", "sidebar-menu-badge"])
      expect(classesOf(dom.querySelector(`[data-slot="${slot}"]`)!)).toContain(
        "peer-data-active/menu-button:text-selected",
      );
  });

  // The base layer keys on the attribute the rail prints, so the two can't part. The pixels are the browser proof's.
  test("a ship's html takes the deep ground, keyed to the rail, and a page with no rail stays on stock", () => {
    const css = read("dist/v2/superthread.css");
    const ship = /html:has\(\[data-mk="([a-z-]+)"\]\) \{([^}]*)\}/.exec(css);
    expect(ship?.[2]).toContain("background-color: var(--ground);");
    expect(ship?.[2]).toContain("scrollbar-color: var(--sidebar-border) var(--ground);");
    expect(server(<FleetRail current="orbit" />).querySelector(`[data-mk="${ship?.[1]}"]`)).not.toBeNull();
    expect(css).not.toMatch(/(^|\n)\s*html \{[^}]*background/);
  });

  test("markBase prefixes every mark, the dark mark at rest and the light one for the inverted cell", () => {
    const srcs = (node: ReactNode) => [...server(node).querySelectorAll("img")].map((img) => img.getAttribute("src")!);

    const local = srcs(<FleetRail current="orbit" hrefs={HREFS} markBase="/marks" />);
    expect(local.sort()).toEqual(
      [
        "/marks/superthread/superthread-dark.svg",
        ...ships.flatMap((ship) => [`/marks/${ship.id}/${ship.mark.dark}`, `/marks/${ship.id}/${ship.mark.light}`]),
      ].sort(),
    );
    expect(srcs(<FleetRail current="orbit" hrefs={HREFS} markBase="/marks/" />).sort()).toEqual(local);
    const remote = srcs(<FleetRail current="orbit" hrefs={HREFS} />);
    expect(remote.length).toBe(local.length);
    expect(remote.every((src) => src.startsWith("https://superthread.mauricekleine.com/marks/"))).toBe(true);
  });

  test("a ship the hrefs leave out links to its fleet url; a ship with no url stays a disabled cell", () => {
    // trisys's own call: only its own ship is given
    const dom = server(<FleetRail current="trisys" hrefs={{ trisys: "/" }} />);
    const rail = dom.querySelector('nav[aria-label="Fleet"]')!;
    const links = (el: Element) => [nameOf(el), el.getAttribute("href"), el.getAttribute("aria-disabled")];
    expect(links(rail.querySelector('[data-slot="fleet-rail-home"]')!)).toEqual([
      "superthread",
      "https://superthread.mauricekleine.com",
      null,
    ]);
    expect([...rail.querySelectorAll('[data-slot="fleet-rail-cell"]')].map(links)).toEqual([
      ["orbit", "https://orbit.mauricekleine.com", null],
      ["quanta", "https://quanta.mauricekleine.com", null],
      ["trisys", "/", null],
      ["constellation", "https://constellation.mauricekleine.com", null],
      ["artifacts", "https://artifacts.mauricekleine.com", null],
      ["telemetry", "https://telemetry.mauricekleine.com", null],
      ["thuis", "https://home.mauricekleine.com", null],
    ]);
    expect([...dom.querySelectorAll("[aria-current]")].map(nameOf)).toEqual(["trisys"]);
    // soliton keeps its mark and takes no cell; the last cell is the mode control
    expect(rail.querySelector('[aria-label="soliton"]')).toBeNull();
    expect(rail.querySelector('[data-slot="fleet-rail-mode"]')?.tagName).toBe("BUTTON");
  });

  test("an href of null unlinks a cell or the home mark, and an href given wins over the fleet url", () => {
    const dom = server(
      <FleetRail current="orbit" label="ships" hrefs={{ home: null, orbit: "/orbit", quanta: null }} />,
    );
    const rail = dom.querySelector('nav[aria-label="ships"]')!;
    const home = rail.querySelector('[data-slot="fleet-rail-home"]')!;
    expect([home.tagName, home.hasAttribute("href"), nameOf(home)]).toEqual(["SPAN", false, "superthread"]);
    const cell = (name: string) => rail.querySelector(`[data-slot="fleet-rail-cell"][aria-label="${name}"]`)!;
    expect(cell("orbit").getAttribute("href")).toBe("/orbit");
    expect([cell("quanta").tagName, cell("quanta").getAttribute("aria-disabled")]).toEqual(["SPAN", "true"]);
    expect(cell("trisys").getAttribute("href")).toBe("https://trisys.mauricekleine.com");
  });

  // The world's `gutter dk`: on the deep ground the frame (the rail and the ship's sidebar) prints in the dark palette
  // in both modes, and the page beside it keeps the page's mode. The pixels (the ground kept, the inks) are the
  // browser proof's.
  test("the rail holds the ship's sidebar in its dark frame and the page beside it, and names no detail", () => {
    const dom = server(
      <FleetRail
        current="orbit"
        hrefs={HREFS}
        sidebar={
          <s.SidebarContent>
            <s.SidebarMenu>
              <s.SidebarMenuItem>
                <s.SidebarMenuButton isActive>board</s.SidebarMenuButton>
              </s.SidebarMenuItem>
            </s.SidebarMenu>
          </s.SidebarContent>
        }
      >
        <main>the board</main>
      </FleetRail>,
    );
    const wrapper = dom.querySelector('[data-mk="fleet-rail"]')!;
    const frame = wrapper.querySelector('[data-slot="fleet-rail-frame"]')!;
    const button = frame.querySelector('[data-slot="sidebar"] [data-slot="sidebar-menu-button"]');
    expect(button?.textContent).toBe("board");
    expect(wrapper.querySelector("main")?.textContent).toBe("the board");
    expect(rendered(wrapper).flatMap(({ el }) => textures(el))).toEqual([]);
    expect(nullsRing(dom)).toEqual([]);

    expect(darkScope(wrapper)).toBeNull();
    expect(darkScope(frame)).toBe(frame);
    const cells = [...frame.querySelectorAll('[data-slot="fleet-rail-cell"], [data-slot="fleet-rail-home"]')];
    expect(cells.length).toBe(ships.length + 1);
    for (const el of [...cells, button]) expect(frame.contains(darkScope(el))).toBe(true);
    expect(darkScope(wrapper.querySelector("main"))).toBeNull();
  });

  test("the sidebar marks its wrapper, keeps its slots, and names no detail on its own parts", () => {
    const menu = (
      <s.SidebarContent>
        <s.SidebarGroup>
          <s.SidebarGroupLabel>orbit</s.SidebarGroupLabel>
          <s.SidebarGroupAction>+</s.SidebarGroupAction>
          <s.SidebarGroupContent>
            <s.SidebarMenu>
              <s.SidebarMenuItem>
                <s.SidebarMenuButton isActive>board</s.SidebarMenuButton>
                <s.SidebarMenuAction>more</s.SidebarMenuAction>
                <s.SidebarMenuBadge>3</s.SidebarMenuBadge>
              </s.SidebarMenuItem>
              <s.SidebarMenuItem>
                <s.SidebarMenuButton>runs</s.SidebarMenuButton>
                <s.SidebarMenuSub>
                  <s.SidebarMenuSubItem>
                    <s.SidebarMenuSubButton isActive href="#">
                      today
                    </s.SidebarMenuSubButton>
                  </s.SidebarMenuSubItem>
                </s.SidebarMenuSub>
              </s.SidebarMenuItem>
            </s.SidebarMenu>
          </s.SidebarGroupContent>
        </s.SidebarGroup>
      </s.SidebarContent>
    );
    const dom = server(
      <>
        <s.SidebarProvider>
          <s.Sidebar collapsible="none">
            <s.SidebarHeader>orbit</s.SidebarHeader>
            {menu}
            <s.SidebarFooter>synthetic</s.SidebarFooter>
          </s.Sidebar>
          <s.SidebarInset>page</s.SidebarInset>
        </s.SidebarProvider>
        <s.SidebarProvider>
          <s.Sidebar collapsible="icon">
            {menu}
            <s.SidebarRail />
          </s.Sidebar>
        </s.SidebarProvider>
      </>,
    );

    const wrappers = [...dom.querySelectorAll('[data-slot="sidebar-wrapper"]')];
    expect(wrappers.map((el) => el.getAttribute("data-mk"))).toEqual(["sidebar", "sidebar"]);
    expect(dom.querySelectorAll('[data-slot="sidebar-menu-button"][data-active]').length).toBe(2);
    expect(dom.querySelectorAll('[data-slot="sidebar-menu-sub-button"][data-active]').length).toBe(2);
    const own = rendered(dom).filter(({ el }) => (el.getAttribute("data-slot") ?? "").startsWith("sidebar"));
    expect(own.length).toBeGreaterThan(20);
    expect(own.flatMap(({ el }) => textures(el))).toEqual([]);
    expect(nullsRing(dom)).toEqual([]);

    // The world's `gutter dk` again: what the sidebar holds prints in the dark palette, inside the element that
    // paints the ground, which keeps the page's mode, as do the wrapper and the page.
    const grounds = [
      dom.querySelector('[data-slot="sidebar"]:not([data-state])')!,
      dom.querySelector('[data-slot="sidebar-inner"]')!,
    ];
    for (const ground of grounds) {
      expect(darkScope(ground)).toBeNull();
      const parts = ground.querySelectorAll('[data-slot^="sidebar-"]');
      expect(parts.length).toBeGreaterThan(10);
      for (const part of parts) expect(ground.contains(darkScope(part))).toBe(true);
    }
    for (const el of [...wrappers, dom.querySelector('[data-slot="sidebar-inset"]')!]) expect(darkScope(el)).toBeNull();
  });

  test("the open dialog: a square sheet on the contact lift, a subtitle and the close glyph", async () => {
    await client(
      <dialogItem.Dialog defaultOpen>
        <dialogItem.DialogContent>
          <dialogItem.DialogHeader>
            <dialogItem.DialogTitle>delete the run</dialogItem.DialogTitle>
            <dialogItem.DialogDescription>
              the run and its three logs go. this cannot be undone.
            </dialogItem.DialogDescription>
          </dialogItem.DialogHeader>
          <dialogItem.DialogFooter showCloseButton />
        </dialogItem.DialogContent>
      </dialogItem.Dialog>,
    );

    const popups = [...document.body.querySelectorAll('[data-mk="dialog"]')];
    expect(popups.length).toBe(1);
    const popup = popups[0]!;
    expect(popup.getAttribute("data-slot")).toBe("dialog-content");
    expect(textures(popup)).toEqual(claim("dialog"));
    expect(classesOf(popup)).toContain(LIFT.dialog!);
    expect(classesOf(popup)).toContain("shadow-sheet");
    expect(classesOf(popup.querySelector('[data-slot="dialog-title"]')!)).toContain("type-subtitle");
    expect(classesOf(popup.querySelector('[data-slot="dialog-description"]')!)).toContain("[&_a]:text-foreground");
    const overlay = document.body.querySelector('[data-slot="dialog-overlay"]');
    expect(overlay).not.toBeNull();
    // The sheet and the scrim fade by animation, which their duration sets, and transition nothing.
    for (const el of [popup, overlay!]) expect(transitions(classesOf(el))).toEqual(["transition-none"]);
    // The texture's whole-pixel rule: the centring offsets round to whole pixels (the browser proof measures it).
    const placement = classesOf(popup).filter((c) =>
      /^(?:-?inset|-?top|-?left|-?right|-?bottom|-?translate|\[translate|m-auto|-?m[xy]?-)/.test(utilityOf(c)),
    );
    expect(placement.sort()).toEqual([
      "[translate:round(-50%,1px)_round(-50%,1px)]",
      "left-[round(50%,1px)]",
      "top-[round(50%,1px)]",
    ]);

    const close = popup.querySelector('[data-slot="dialog-close"]');
    expect(pathOf(close)).toBe(pathOf(server(<Icon name="close" />)));
    expect(labelsOf(popup)).toEqual(["Close"]);
    expect(popup.querySelector('[data-slot="dialog-footer"]')?.textContent).toBe("Close");
    expect(nullsRing(document.body)).toEqual([]);
  });

  test("toasts: each on the contact lift with its kind's status glyph, warning on the pause", async () => {
    const manager = toastItem.createToastManager();
    await client(<toastItem.Toaster toastManager={manager} limit={10} timeout={0} />);
    const kinds = {
      success: "done",
      info: "running",
      warning: "waiting",
      error: "failed",
      loading: "running",
    } as const;
    await act(async () => {
      for (const type of Object.keys(kinds)) manager.add({ title: `${type} toast`, description: "synthetic", type });
      manager.add({ title: "plain toast", actionProps: { children: "undo" } });
    });

    const toasts = [...document.body.querySelectorAll('[data-mk="toast"]')];
    expect(toasts.length).toBe(6);
    for (const toast of toasts) {
      expect(toast.getAttribute("data-slot")).toBe("toast");
      expect(textures(toast)).toEqual(claim("toast"));
      expect(classesOf(toast)).toContain(LIFT.toast!);
      expect(classesOf(toast)).toContain("shadow-leaf");
      // The stack moves a textured root only by translation: a scale would resample its contact screen.
      expect(classesOf(toast).filter((c) => /scale/.test(c))).toEqual([]);
    }
    const byTitle = (title: string) =>
      toasts.find((toast) => toast.querySelector('[data-slot="toast-title"]')?.textContent === title)!;
    for (const [type, state] of Object.entries(kinds))
      expect(pathOf(byTitle(`${type} toast`).querySelector('[data-slot="toast-icon"]'))).toBe(
        pathOf(server(<StatusGlyph state={state} />)),
      );
    const plain = byTitle("plain toast");
    expect(plain.querySelector('[data-slot="toast-icon"]')).toBeNull();
    expect(plain.querySelector('[data-slot="toast-action"]')?.textContent).toBe("undo");
    expect(plain.querySelector('[data-slot="toast-close"]')?.getAttribute("aria-label")).toBe("Close toast");
    expect(nullsRing(document.body)).toEqual([]);
  });

  test("the dialog and the toaster hand portalProps to their portals", async () => {
    const pane = document.createElement("div");
    pane.className = "dark";
    document.body.append(pane);
    mounted.push(async () => pane.remove());
    const manager = toastItem.createToastManager();
    await client(
      <>
        <dialogItem.Dialog defaultOpen>
          <dialogItem.DialogContent portalProps={{ container: pane }}>
            <dialogItem.DialogTitle>rename the ship</dialogItem.DialogTitle>
          </dialogItem.DialogContent>
        </dialogItem.Dialog>
        <toastItem.Toaster toastManager={manager} timeout={0} portalProps={{ container: pane }} />
      </>,
    );
    await act(async () => {
      manager.add({ title: "or-412 picked up", type: "info" });
    });

    for (const slot of ["dialog-overlay", "dialog-content", "toast-viewport", "toast"])
      expect([slot, pane.querySelectorAll(`[data-slot="${slot}"]`).length]).toEqual([slot, 1]);
  });

  test("ToastList prints a provider's toasts in a viewport of your own, each with its ToastIcon", async () => {
    const manager = toastItem.createToastManager();
    await client(
      <toastItem.ToastProvider toastManager={manager}>
        <toastItem.ToastViewport data-testid="own" className="relative">
          <toastItem.ToastList />
        </toastItem.ToastViewport>
      </toastItem.ToastProvider>,
    );
    await act(async () => {
      manager.add({ title: "artifacts is waiting", description: "a review needs you.", type: "warning", timeout: 0 });
    });

    const toasts = [...document.body.querySelectorAll('[data-testid="own"] [data-mk="toast"]')];
    expect(toasts.map((el) => el.querySelector('[data-slot="toast-title"]')?.textContent)).toEqual([
      "artifacts is waiting",
    ]);
    const waiting = pathOf(server(<StatusGlyph state="waiting" />));
    expect(pathOf(toasts[0]!.querySelector('[data-slot="toast-icon"]'))).toBe(waiting);
    expect(pathOf(server(<toastItem.ToastIcon type="warning" />))).toBe(waiting);
    expect(server(<toastItem.ToastIcon type={undefined} />).innerHTML).toBe("");
  });

  test("ToastList prints a toast's one action by default, and its actions slot fills the row from the toast", async () => {
    type Printed = { undo?: string };
    const notes: ToastManagerAddOptions<Printed>[] = [
      {
        title: "chapter 7 published",
        type: "success",
        timeout: 0,
        actionProps: { children: "view chapter" },
        data: { undo: "undo" },
      },
      { title: "or-412 picked up", type: "info", timeout: 0 },
    ];
    const stock = toastItem.createToastManager<Printed>();
    const slotted = toastItem.createToastManager<Printed>();
    await client(
      <>
        <toastItem.ToastProvider toastManager={stock}>
          <toastItem.ToastViewport data-testid="stock" className="relative">
            <toastItem.ToastList />
          </toastItem.ToastViewport>
        </toastItem.ToastProvider>
        <toastItem.ToastProvider toastManager={slotted}>
          <toastItem.ToastViewport data-testid="slotted" className="relative">
            <toastItem.ToastList<Printed>
              actions={(item) => (
                <>
                  <toastItem.ToastAction />
                  {item.data?.undo && (
                    <Button variant="ghost" size="sm">
                      {item.data.undo}
                    </Button>
                  )}
                </>
              )}
            />
          </toastItem.ToastViewport>
        </toastItem.ToastProvider>
      </>,
    );
    await act(async () => {
      for (const manager of [stock, slotted]) for (const note of notes) manager.add(note);
    });

    // Each toast's actions, every button but its close, as slot and text, by title.
    const rows = (testid: string) =>
      Object.fromEntries(
        [...document.body.querySelectorAll(`[data-testid="${testid}"] [data-mk="toast"]`)].map((toast) => [
          toast.querySelector('[data-slot="toast-title"]')?.textContent,
          [...toast.querySelectorAll('button:not([data-slot="toast-close"])')].map(
            (el) => `${el.getAttribute("data-slot")}: ${el.textContent}`,
          ),
        ]),
      );
    expect(rows("stock")).toEqual({
      "chapter 7 published": ["toast-action: view chapter"],
      "or-412 picked up": [],
    });
    expect(rows("slotted")).toEqual({
      "chapter 7 published": ["toast-action: view chapter", "button: undo"],
      "or-412 picked up": [],
    });
    expect(nullsRing(document.body)).toEqual([]);
  });

  test("the app's ref takes a toast's root, and a callback ref's cleanup runs on detach in place of a call with null", async () => {
    const manager = toastItem.createToastManager();
    const object: { current: HTMLDivElement | null } = { current: null };
    const plain: string[] = [];
    const cleaned: string[] = [];
    const refs: Record<string, Ref<HTMLDivElement>> = {
      object,
      plain: (el) => void plain.push(el?.getAttribute("data-slot") ?? "null"),
      cleaned: (el) => {
        cleaned.push(el?.getAttribute("data-slot") ?? "null");
        return () => void cleaned.push("cleanup");
      },
    };
    function Stack() {
      const { toasts } = toastItem.useToastManager();
      return toasts.map((item) => (
        <toastItem.Toast key={item.id} toast={item} ref={refs[item.title as string]}>
          <toastItem.ToastTitle />
        </toastItem.Toast>
      ));
    }
    await client(
      <toastItem.ToastProvider toastManager={manager}>
        <toastItem.ToastViewport data-testid="refs" className="relative">
          <Stack />
        </toastItem.ToastViewport>
      </toastItem.ToastProvider>,
    );
    await act(async () => {
      for (const title of Object.keys(refs)) manager.add({ title, timeout: 0 });
    });
    const titled = [...document.body.querySelectorAll('[data-testid="refs"] [data-slot="toast"]')].find(
      (toast) => toast.textContent === "object",
    );
    expect(titled !== undefined && object.current === titled).toBe(true);
    await mounted.pop()!();
    expect(object.current).toBeNull();
    expect(plain).toEqual(["toast", "null"]);
    expect(cleaned).toEqual(["toast", "cleanup"]);
  });

  test("on a phone the stack drops from the top of the window, where a swipe up dismisses a toast", async () => {
    // A finger's swipe on a toast: down, two moves of half the distance each, then up anywhere on the page.
    const swipe = async (el: Element, dy: number) => {
      const at = (type: string, y: number, movementY = 0) =>
        new PointerEvent(type, {
          bubbles: true,
          button: 0,
          pointerId: 1,
          pointerType: "touch",
          clientX: 100,
          clientY: y,
          movementY,
        });
      await act(async () => el.dispatchEvent(at("pointerdown", 300)));
      await act(async () => el.dispatchEvent(at("pointermove", 300 + dy / 2, dy / 2)));
      await act(async () => el.dispatchEvent(at("pointermove", 300 + dy, dy / 2)));
      await act(async () => document.dispatchEvent(at("pointerup", 300 + dy)));
    };
    // Whether the toast titled so is still up: a dismissed toast leaves, or holds its ending style while it goes.
    const up = (title: string) =>
      [...document.body.querySelectorAll('[data-mk="toast"]:not([data-ending-style])')].some(
        (el) => el.querySelector('[data-slot="toast-title"]')?.textContent === title,
      );
    const PHONE = "[@media(max-width:600px)]:";

    const width = window.innerWidth;
    await act(async () => viewport.setViewport({ width: 390 }));
    try {
      const manager = toastItem.createToastManager();
      await client(<toastItem.Toaster toastManager={manager} timeout={0} />);
      await act(async () => {
        manager.add({ title: "draft saved", type: "success" });
      });

      // The viewport takes the window's top edge, 12 px in, and the toast hangs from the viewport's top.
      const view = classesOf(document.body.querySelector('[data-slot="toast-viewport"]')!);
      for (const cls of ["inset-x-3", "top-[calc(12px+env(safe-area-inset-top,0px))]", "bottom-auto"])
        expect(view).toContain(`${PHONE}${cls}`);
      const toast = document.body.querySelector('[data-mk="toast"]')!;
      for (const cls of ["top-0", "bottom-auto"]) expect(classesOf(toast)).toContain(`${PHONE}${cls}`);

      // A swipe down would pull it into the page, so it springs back; a swipe up takes it off the top.
      await swipe(toast, 120);
      expect(up("draft saved")).toBe(true);
      await swipe(toast, -120);
      expect(up("draft saved")).toBe(false);
    } finally {
      await act(async () => viewport.setViewport({ width }));
    }

    // A wider window keeps the stack at the bottom, where a swipe down dismisses it.
    const manager = toastItem.createToastManager();
    await client(<toastItem.Toaster toastManager={manager} timeout={0} />);
    await act(async () => {
      manager.add({ title: "or-412 picked up", type: "info" });
    });
    const wide = [...document.body.querySelectorAll('[data-mk="toast"]')].find(
      (el) => el.querySelector('[data-slot="toast-title"]')?.textContent === "or-412 picked up",
    )!;
    await swipe(wide, -120);
    expect(up("or-412 picked up")).toBe(true);
    await swipe(wide, 120);
    expect(up("or-412 picked up")).toBe(false);
  });

  test("a toast portaled into a phone's frame swipes as the frame's css places it, whatever the window's width", async () => {
    // A phone's frame: a window of its own, 390 px wide, beside a window wider than a phone.
    const inner = new FrameWindow({ width: 390, height: 844 }) as unknown as Window & typeof globalThis;
    const host = document.createElement("div");
    document.body.append(host);
    const reactRoot = createRoot(host);
    try {
      expect(window.matchMedia("(max-width: 600px)").matches).toBe(false);
      expect(inner.matchMedia("(max-width: 600px)").matches).toBe(true);
      const manager = toastItem.createToastManager();
      await act(async () =>
        reactRoot.render(
          <toastItem.Toaster
            toastManager={manager}
            timeout={0}
            portalProps={{ container: inner.document.body as unknown as HTMLElement }}
          />,
        ),
      );
      await act(async () => {
        manager.add({ title: "sent to sam", type: "success" });
      });
      const toast = inner.document.querySelector('[data-mk="toast"]')!;
      const at = (type: string, y: number, movementY = 0) =>
        new inner.PointerEvent(type, {
          bubbles: true,
          button: 0,
          pointerId: 1,
          pointerType: "touch",
          clientX: 100,
          clientY: y,
          movementY,
        });
      const swipe = async (dy: number) => {
        await act(async () => toast.dispatchEvent(at("pointerdown", 300)));
        await act(async () => toast.dispatchEvent(at("pointermove", 300 + dy / 2, dy / 2)));
        await act(async () => toast.dispatchEvent(at("pointermove", 300 + dy, dy / 2)));
        await act(async () => inner.document.dispatchEvent(at("pointerup", 300 + dy)));
      };
      const up = () => toast.isConnected && !toast.hasAttribute("data-ending-style");
      // The frame's css hangs the toast from its top, so a swipe down pulls it into the page and it springs back.
      await swipe(120);
      expect(up()).toBe(true);
      await swipe(-120);
      expect(up()).toBe(false);
    } finally {
      await act(async () => reactRoot.unmount());
      host.remove();
      await (inner as unknown as FrameWindow).happyDOM.close();
    }
  });

  test("the toast viewport names its region in sentence case, and an aria-label passed in names it instead", async () => {
    const manager = toastItem.createToastManager();
    await client(
      <>
        <toastItem.Toaster toastManager={manager} timeout={0} />
        <toastItem.ToastProvider>
          <toastItem.ToastViewport data-testid="own" aria-label="Fleet alerts" />
        </toastItem.ToastProvider>
      </>,
    );
    await act(async () => {
      manager.add({ title: "or-412 picked up", type: "info" });
    });

    const named = (selector: string) =>
      [...document.body.querySelectorAll(`[data-slot="toast-viewport"]${selector}`)].map((el) =>
        el.getAttribute("aria-label"),
      );
    expect(named(":not([data-testid])")).toEqual(["Notifications"]);
    expect(named('[data-testid="own"]')).toEqual(["Fleet alerts"]);
  });

  test("the toast viewport stacks above z-50 modal overlays", async () => {
    const manager = toastItem.createToastManager();
    await client(
      <>
        <dialogItem.Dialog defaultOpen>
          <dialogItem.DialogContent>
            <dialogItem.DialogTitle>confirm action</dialogItem.DialogTitle>
          </dialogItem.DialogContent>
        </dialogItem.Dialog>
        <toastItem.Toaster toastManager={manager} timeout={0} />
      </>,
    );
    await act(async () => {
      manager.add({ title: "saved", type: "success" });
    });

    const toastViewport = document.body.querySelector('[data-slot="toast-viewport"]')!;
    const overlay = document.body.querySelector('[data-slot="dialog-overlay"]')!;
    const dialog = document.body.querySelector('[data-slot="dialog-content"]')!;

    const zIndexOf = (el: Element) => {
      const token = classesOf(el).find((cls) => /^z-(?:\d+|\[\d+\])$/.test(cls));
      return token ? Number(token.replace(/^z-\[?(\d+)\]?$/, "$1")) : Number.NaN;
    };

    expect(classesOf(toastViewport)).toContain("z-100");
    expect(classesOf(toastViewport)).not.toContain("z-50");
    expect(zIndexOf(toastViewport)).toBeGreaterThan(zIndexOf(overlay));
    expect(zIndexOf(toastViewport)).toBeGreaterThan(zIndexOf(dialog));
  });

  test("the rail takes a className on the wrapper that paints the ground, merged with its own", () => {
    const wrapper = server(<FleetRail current="orbit" className="st-frame min-h-0" />).querySelector(
      '[data-mk="fleet-rail"]',
    )!;
    const classes = classesOf(wrapper);
    for (const cls of ["st-frame", "min-h-0", "bg-sidebar"]) expect(classes).toContain(cls);
    expect(classes).not.toContain("min-h-svh");
  });

  // The tab hides by its clip: drawn back to its left edge on the rail, up to its top edge on the bar. Crossing 900 px
  // moves the clip from one form to the other, and halfway it uncovers a corner of the tab, a sliver beside every
  // cell, unless the tab is also invisible while it is hidden.
  test("the rail's hidden tab never shows as the viewport crosses 900 px, and each cell keeps its ship's name", () => {
    const dom = server(<FleetRail current="orbit" hrefs={{ orbit: "/orbit" }} />);
    const cells = [...dom.querySelectorAll('[data-slot="fleet-rail-cell"]')];
    expect(cells.length).toBe(ships.length);
    for (const cell of cells) {
      const classes = classesOf(cell.querySelector('[data-slot="fleet-rail-label"]')!);
      const rail = insetOf(classes.find((c) => c.startsWith("[clip-path:")))!;
      const bar = insetOf(classes.find((c) => c.startsWith(`${BAR}[clip-path:`))) ?? rail;
      expect([clipsAway(rail), clipsAway(bar)]).toEqual([true, true]);
      if (clipsAway(rail.map((v, i) => (v + bar[i]!) / 2))) continue;
      expect(classes).toContain("invisible");
      for (const shown of ["group-hover/cell:visible", "group-focus-visible/cell:visible"])
        expect(classes).toContain(shown);
      expect(transitioned(classes)).toEqual(expect.arrayContaining(["clip-path", "visibility"]));
    }
    // An invisible tab names nothing, so the cell names its ship.
    expect(cells.map((cell) => cell.getAttribute("aria-label"))).toEqual(ships.map((ship) => ship.name));
  });

  // Integration-only in S1.F round 2b: the descriptors are fleet.ts's, which S1.F-L generates from the vendored DESC.
  test("the rail's tab prints the ship's name over its descriptor, in the light palette's muted ink in both modes", () => {
    for (const mode of ["light", "dark"]) {
      const dom = server(
        <div className={mode}>
          <FleetRail current="orbit" hrefs={{ orbit: "/orbit" }} />
        </div>,
      );
      const frame = dom.querySelector('[data-slot="fleet-rail-frame"]')!;
      const cells = [...dom.querySelectorAll('[data-slot="fleet-rail-cell"]')];
      const lines = (cell: Element) =>
        [...cell.querySelector('[data-slot="fleet-rail-label"]')!.children].map((line) => line.textContent);
      expect(cells.map(lines)).toEqual(ships.map((ship) => [ship.name, ship.desc]));
      expect(fleet.every((ship) => typeof ship.desc === "string" && ship.desc.length > 0)).toBe(true);

      for (const cell of cells) {
        const desc = cell.querySelector('[data-slot="fleet-rail-description"]')!;
        // The tab is the dark frame's foreground, the light stock, so the descriptor opens a light scope inside it.
        expect(classesOf(desc)).toEqual(expect.arrayContaining(["light", "text-muted-foreground"]));
        expect(darkScope(desc)).toBe(frame);
        // A reader hears it as the cell's description; the cell's name stays the ship's.
        expect(desc.id).not.toBe("");
        expect(cell.getAttribute("aria-describedby")).toBe(desc.id);
      }
      expect(new Set(cells.map((cell) => cell.getAttribute("aria-describedby"))).size).toBe(cells.length);
    }
  });

  test("a menu skeleton draws the same bar on the server and in the client that hydrates it", async () => {
    const tree = (
      <s.SidebarProvider>
        <s.SidebarMenu>
          {[0, 1, 2].map((row) => (
            <s.SidebarMenuItem key={row}>
              <s.SidebarMenuSkeleton showIcon />
            </s.SidebarMenuItem>
          ))}
        </s.SidebarMenu>
      </s.SidebarProvider>
    );
    const widths = (scope: ParentNode) =>
      [...scope.querySelectorAll('[data-sidebar="menu-skeleton-text"]')].map(
        (el) => /--skeleton-width:\s*([^;]+)/.exec(el.getAttribute("style") ?? "")?.[1] ?? "",
      );

    // A drawn width would differ between renders: every draw here gives a new number.
    const random = Math.random;
    let draws = 0;
    Math.random = () => (++draws * 0.37) % 1;
    const errors: string[] = [];
    const error = console.error;
    try {
      const html = renderToString(tree);
      expect(renderToString(tree)).toBe(html);
      const host = document.createElement("div");
      host.innerHTML = html;
      document.body.append(host);
      console.error = (...args: unknown[]) => void errors.push(args.map(String).join(" "));
      let hydrated: ReturnType<typeof hydrateRoot> | undefined;
      await act(async () => {
        hydrated = hydrateRoot(host, tree);
      });
      mounted.push(async () => {
        await act(async () => hydrated?.unmount());
        host.remove();
      });
      expect(errors.filter((message) => /hydrat/i.test(message))).toEqual([]);

      const served = widths(host);
      expect(served.length).toBe(3);
      expect(served.every((w) => /^\d+%$/.test(w) && parseInt(w) >= 50 && parseInt(w) < 90)).toBe(true);
      expect(new Set(served).size).toBeGreaterThan(1);
    } finally {
      Math.random = random;
      console.error = error;
    }
  });

  test("the sidebar names its trigger, its rail and its mobile sheet in sentence case", async () => {
    const desktop = server(
      <s.SidebarProvider>
        <s.Sidebar collapsible="icon">
          <s.SidebarRail />
        </s.Sidebar>
        <s.SidebarInset>
          <s.SidebarTrigger />
        </s.SidebarInset>
      </s.SidebarProvider>,
    );
    expect(labelsOf(desktop)).toEqual(["Toggle sidebar", "Toggle sidebar", "Toggle sidebar"]);

    // A phone's window: the sidebar opens as a sheet, titled for a reader alone.
    const width = window.innerWidth;
    await act(async () => viewport.setViewport({ width: 500 }));
    try {
      await client(
        <s.SidebarProvider>
          <s.Sidebar>
            <s.SidebarContent>runs</s.SidebarContent>
          </s.Sidebar>
          <s.SidebarTrigger />
        </s.SidebarProvider>,
      );
      await act(async () => (document.body.querySelector('[data-slot="sidebar-trigger"]') as HTMLElement).click());
      const sheet = document.body.querySelector('[data-slot="sidebar"][data-mobile="true"]');
      expect(sheet).not.toBeNull();
      const header = [...sheet!.querySelectorAll('[data-slot="sheet-title"], [data-slot="sheet-description"]')];
      expect(header.map((el) => el.textContent)).toEqual(["Sidebar", "Displays the mobile sidebar."]);
    } finally {
      await act(async () => viewport.setViewport({ width }));
    }
  });

  test("the sidebar trigger's arrow turns to point the other way on a right-to-left page", () => {
    const dom = server(
      <s.SidebarProvider>
        <s.SidebarTrigger />
      </s.SidebarProvider>,
    );
    expect(classesOf(dom.querySelector('[data-slot="sidebar-trigger"] svg')!)).toEqual(["rtl:rotate-180"]);
  });

  test("the dialog and the toast export shadcn's names, and the toast its list and icon", () => {
    expect(Object.keys(dialogItem).sort()).toEqual(shadcnExports("dialog"));
    expect(Object.keys(toastItem).sort()).toEqual(shadcnExports("toast"));
  });
});
