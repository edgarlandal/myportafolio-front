"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type GalleryWallProps = {
  label: string;
  previousLabel: string;
  nextLabel: string;
  children: ReactNode;
};

export function GalleryWall({ label, previousLabel, nextLabel, children }: GalleryWallProps) {
  const wallRef = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ atStart: true, atEnd: false });

  useEffect(() => {
    const wall = wallRef.current;
    if (!wall) return;

    const updateEdges = () => {
      const remaining = wall.scrollWidth - wall.clientWidth - wall.scrollLeft;
      setEdges({ atStart: wall.scrollLeft <= 1, atEnd: remaining <= 1 });
    };
    // ResizeObserver also fires once on observe, which sets the initial state.
    const observer = new ResizeObserver(updateEdges);
    observer.observe(wall);
    wall.addEventListener("scroll", updateEdges, { passive: true });

    return () => {
      observer.disconnect();
      wall.removeEventListener("scroll", updateEdges);
    };
  }, []);

  const walk = (direction: -1 | 1) => {
    const wall = wallRef.current;
    wall?.scrollBy({ left: direction * wall.clientWidth * 0.6 });
  };

  return (
    <div>
      {/* relative keeps absolutely positioned sr-only text inside the scroll area. */}
      <div
        ref={wallRef}
        role="region"
        aria-label={label}
        tabIndex={0}
        className="wall relative flex flex-col gap-16 px-5 pt-10 pb-16 -outline-offset-4 sm:px-16 lg:scroll-pl-16 lg:flex-row lg:gap-16 lg:overflow-x-auto lg:[scrollbar-width:thin] lg:pt-8 lg:pb-6"
      >
        {children}
      </div>
      <div className="hidden h-24 items-center justify-end gap-3 border-t-12 border-room bg-floor px-16 lg:flex">
        <WalkButton label={previousLabel} disabled={edges.atStart} onClick={() => walk(-1)}>
          <path d="M20 12H4M11 5l-7 7 7 7" />
        </WalkButton>
        <WalkButton label={nextLabel} disabled={edges.atEnd} onClick={() => walk(1)}>
          <path d="M4 12h16M13 5l7 7-7 7" />
        </WalkButton>
      </div>
    </div>
  );
}

type WalkButtonProps = {
  label: string;
  disabled: boolean;
  onClick: () => void;
  children: ReactNode;
};

function WalkButton({ label, disabled, onClick, children }: WalkButtonProps) {
  return (
    // aria-disabled keeps keyboard focus on the button when the visitor reaches the end.
    <button
      type="button"
      aria-label={label}
      aria-disabled={disabled}
      onClick={onClick}
      className="grid size-14 cursor-pointer place-items-center rounded-[3px] bg-ink text-paper transition-colors hover:bg-accent aria-disabled:cursor-default aria-disabled:bg-ink/35"
    >
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="size-7 fill-none stroke-current stroke-[2.5]"
      >
        {children}
      </svg>
    </button>
  );
}
