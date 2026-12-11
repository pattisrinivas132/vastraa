const paths = {
  bag: "M5 7.5h14l1 13H4l1-13ZM8.5 8.5v-3a3.5 3.5 0 0 1 7 0v3",
  search: "M15.5 15.5 21 21M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Z",
  heart:
    "M20.4 4.8a5.1 5.1 0 0 0-7.2 0L12 6l-1.2-1.2a5.1 5.1 0 1 0-7.2 7.2L12 20l8.4-8a5.1 5.1 0 0 0 0-7.2Z",
  menu: "M3 7h18M3 12h18M3 17h18",
  close: "m5 5 14 14M19 5 5 19",
  left: "m14.5 5-7 7 7 7",
  right: "m9.5 5 7 7-7 7",
  plus: "M12 5v14M5 12h14",
  minus: "M5 12h14",
  check: "m4 12 5 5L20 6",
  expand: "M9 3H3v6m12-6h6v6M3 15v6h6m12-6v6h-6",
  filter: "M3 7h10m4 0h4M3 17h4m4 0h10M13 4v6M7 14v6",
  chevron: "m5 9 7 7 7-7",
};
export function Icon({
  name,
  size = 21,
  filled = false,
}: {
  name: keyof typeof paths;
  size?: number;
  filled?: boolean;
}) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.45"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  );
}
