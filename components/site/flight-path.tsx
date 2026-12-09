"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { RefObject } from "react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type FlightPathRefs = {
  sectionRef: RefObject<HTMLElement | null>;
  pathRef: RefObject<SVGPathElement | null>;
  planeRef: RefObject<SVGGElement | null>;
  glowRef?: RefObject<SVGPathElement | null>;
};

export function useFlightPath({ sectionRef, pathRef, planeRef, glowRef }: FlightPathRefs) {
  useGSAP(
    () => {
      const section = sectionRef.current;
      const path = pathRef.current;
      const plane = planeRef.current;
      if (!section || !path || !plane) return;

      const length = path.getTotalLength();
      const drawnPaths = [path, glowRef?.current].filter(
        (item): item is SVGPathElement => Boolean(item),
      );

      for (const item of drawnPaths) {
        item.style.strokeDasharray = `${length}`;
        item.style.strokeDashoffset = `${length}`;
      }

      const render = (progress: number) => {
        const clamped = Math.min(1, Math.max(0, progress));
        const distance = length * clamped;
        const offset = length - distance;

        for (const item of drawnPaths) {
          item.style.strokeDashoffset = `${offset}`;
        }

        const point = path.getPointAtLength(distance);
        const tangentPoint = path.getPointAtLength(Math.min(length, distance + 4));
        const angle =
          distance >= length - 0.1
            ? Math.atan2(
                point.y - path.getPointAtLength(Math.max(0, distance - 4)).y,
                point.x - path.getPointAtLength(Math.max(0, distance - 4)).x,
              ) *
              (180 / Math.PI)
            : Math.atan2(tangentPoint.y - point.y, tangentPoint.x - point.x) * (180 / Math.PI);

        plane.setAttribute("transform", `translate(${point.x} ${point.y}) rotate(${angle})`);
        plane.setAttribute("opacity", clamped > 0.015 ? "1" : "0");
      };

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        render(1);
        return;
      }

      ScrollTrigger.create({
        trigger: section,
        start: "top 72%",
        end: "bottom 42%",
        onUpdate: (self) => render(self.progress),
        onRefresh: (self) => render(self.progress),
      });

      render(0);
    },
    { scope: sectionRef },
  );
}

export function PaperPlane({ planeRef }: { planeRef: RefObject<SVGGElement | null> }) {
  return (
    <g ref={planeRef} className="flight-plane" opacity="0">
      <path d="M15 0 -11 -10 -5 0 -11 10 Z" />
      <path className="flight-plane-fold" d="M15 0 -5 0 -1 5 Z" />
    </g>
  );
}
