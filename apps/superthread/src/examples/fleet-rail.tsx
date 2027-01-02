import { useEffect, useRef } from "react";
import { fleet, type ShipId } from "@/components/superthread/lib/fleet";
import { FleetRail } from "@/components/superthread/ui/fleet-rail";
import {
  SidebarContent,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from "@/components/superthread/ui/sidebar";

// Where each cell goes on this site: home to the overview, orbit and quanta to their mock pages, the other ships to
// the page that shows every mark. The printed states unlink trisys with null: a ship with no link is a disabled cell.
const marks = "/foundations/marks";
const withoutTrisys = {
  home: "/",
  orbit: "/mock/orbit",
  quanta: "/mock/reading",
  trisys: null,
  constellation: marks,
  artifacts: marks,
  telemetry: marks,
  thuis: marks,
  soliton: marks,
};
const hrefs = { ...withoutTrisys, trisys: marks };

// The site serves the marks itself, under /marks/<id>/.
const markBase = "/marks";

// The rail in a specimen: the ground is as tall as the rail, not the viewport the provider holds (min-h-svh), and
// on the bar it runs under the whole bar. On a phone the frame's side inset drops to 10 px and the ground runs to the
// pane's edges (components-c.css), so the home cell and all six ships fit the pane at 390 px.
const specimen =
  "min-h-0 [@media(max-width:900px)]:min-w-max [@media(max-width:600px)]:[&>[data-slot=fleet-rail-frame]]:px-2.5";
// and on the bar it leaves room below for a cell's dropped name
const withTab = `${specimen} [@media(max-width:900px)]:pb-10`;

// Orbit's rail, every cell a link.
export function RailLive() {
  return (
    <div className="st-c-ground">
      <FleetRail current="orbit" hrefs={hrefs} markBase={markBase} skipLink={false} className={withTab} />
    </div>
  );
}

// The rail's states, printed: the ship under the pointer, the ship under keyboard focus and trisys with no link, which
// makes it a disabled cell. The rail sets no props on its cells, so the demo states go on after it mounts, on the
// cells in the fleet's order. Beside the column each tab slides out on its cell's own row, so one print holds quanta's
// tab and artifacts'. On the bar at 900 px and below both tabs drop under the row, and artifacts' tab, hanging left,
// covers quanta's, so the page prints each state on a bar of its own there. The print is inert, so it takes no pointer
// and no focus; the ground around it still scrolls.
export function RailStates({ hover, focus }: { hover?: ShipId; focus?: ShipId }) {
  const print = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const cells = print.current?.querySelectorAll('[data-slot="fleet-rail-cell"]');
    const at = (id?: ShipId) => (id ? cells?.[fleet.findIndex((ship) => ship.id === id)] : undefined);
    at(hover)?.setAttribute("data-demo", "hover");
    at(focus)?.setAttribute("data-demo", "focus-visible");
  }, [hover, focus]);
  return (
    <div className="st-c-ground st-c-print">
      <div ref={print} inert>
        <FleetRail current="orbit" hrefs={withoutTrisys} markBase={markBase} skipLink={false} className={withTab} />
      </div>
    </div>
  );
}

const pages = ["Board", "Direction", "Agents", "Settings"];

// Orbit's own nav, passed as the rail's sidebar: it prints beside the rail on the same ground.
function OrbitNav() {
  return (
    <>
      <SidebarHeader className="h-[57px] justify-center px-[11px] py-0">
        <p className="type-subtitle">Orbit</p>
      </SidebarHeader>
      <SidebarSeparator className="mx-0" />
      <SidebarContent>
        <SidebarGroup className="px-0">
          <SidebarMenu>
            {pages.map((page) => (
              <SidebarMenuItem key={page}>
                <SidebarMenuButton isActive={page === "Board"}>
                  <span>{page}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
    </>
  );
}

export function RailWithNav() {
  return (
    <div className="st-c-ground">
      <FleetRail
        current="orbit"
        hrefs={hrefs}
        markBase={markBase}
        skipLink={false}
        className={specimen}
        sidebar={<OrbitNav />}
      />
    </div>
  );
}
