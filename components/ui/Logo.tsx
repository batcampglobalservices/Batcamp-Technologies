import { cn } from "@/lib/cn";

/**
 * Batcamp mark — vector trace of the official logo (B with wings).
 * viewBox is cropped tightly around the mark.
 */
export const LOGO_VIEWBOX = "95 370 1065 515";

export const LOGO_PATHS = [
  // Left wing
  "M310 510 L580 510 C541 553 512 592 490 626 L430 715 L360 638 C262 645 172 680 100 727 C170 650 240 576 310 510 Z",
  // Top stroke, upper bowl and diagonal of the B
  "M380 375 L738 375 C798 375 838 426 838 476 C838 514 815 544 780 562 C680 610 575 657 470 708 L565 591 L735 495 C752 485 746 472 720 472 L512 472 Z",
  // Lower bowl and right wing
  "M870 510 L935 510 C1010 570 1090 650 1155 727 C1070 676 982 648 895 638 L750 795 C705 822 665 846 628 880 C582 843 546 815 510 814 L430 812 C522 766 640 726 740 690 C775 676 790 661 788 641 C785 617 761 608 735 606 C762 595 791 584 820 568 C845 553 862 533 870 510 Z",
];

export function LogoMark({ className, title }: { className?: string; title?: string }) {
  return (
    <svg
      viewBox={LOGO_VIEWBOX}
      className={cn("block", className)}
      fill="currentColor"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      {LOGO_PATHS.map((d) => (
        <path key={d.slice(0, 12)} d={d} />
      ))}
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <LogoMark className="h-[18px] w-auto" />
      <span className="text-[15px] font-medium tracking-[-0.02em]">
        Batcamp<span className="text-muted md:max-lg:hidden"> Technologies</span>
      </span>
    </span>
  );
}
