import * as React from "react";

interface SplitLayoutProps {
  left: React.ReactNode;
  right: React.ReactNode;
  /** keep the left column in view while the right one scrolls; turn off for a column taller than the screen */
  stickyLeft?: boolean;
}

export function SplitLayout({ left, right, stickyLeft = true }: SplitLayoutProps) {
  return (
    <div className="container mx-auto px-4 flex flex-col lg:flex-row gap-12 lg:gap-16 pt-8 pb-24">
      <aside className="w-full lg:w-[35%] shrink-0">
        <div className={`${stickyLeft ? "lg:sticky lg:top-24 " : ""}flex flex-col gap-8 h-max`}>
          {left}
        </div>
      </aside>
      <main className="w-full lg:w-[65%] flex flex-col gap-16 lg:gap-24">
        {right}
      </main>
    </div>
  );
}
