import { assetUrl } from "../../api/client";

const square = (x, y, size) => <rect key={`${x}-${y}`} x={x - size / 2} y={y - size / 2} width={size} height={size} rx="1.2" />;

/** Line icons, in pixels at their real size. */
const icons = {
  app: {
    size: [42, 76],
    art: (
      <>
        <rect x="1.4" y="1.4" width="39.2" height="73.2" rx="4.5" />
        <path d="M1.4 9h39.2M1.4 59.5h39.2M16.5 5h4M25.3 5h.4" />
        {[19, 30.4, 41.7].flatMap((y) => [10, 21, 32].map((x) => square(x, y, 7.4)))}
        <circle cx="21" cy="67" r="3.7" />
      </>
    ),
  },
  code: {
    size: [64, 60],
    art: (
      <>
        <rect x="1.4" y="1.4" width="61.2" height="47.4" rx="5" />
        <path d="M1.4 38.8h61.2M25.2 49l-2 8.6M37.6 49l2 8.6M19.5 58.4h25" />
        <path d="M24 14.6l-8.4 7L24 28.8M39.8 14.6l8.4 7-8.4 7.2M34.2 13.2l-5 17.6" />
      </>
    ),
  },
  writing: {
    size: [49, 77],
    art: (
      <>
        <path d="M4.2 51.5L29.8 6.3a9.9 9.9 0 0 1 17.2 9.9L20.8 60.7zM4.2 51.5L1.6 75.2l19.2-14.5" />
        <path d="M29.5 6.8l17 9.8M26.6 12.6l16.6 9.8M34.6 17.8L13 55.6M3 67.5l5.2 2.8M1.6 75.2h11M16.5 75.2h4M25.6 75.2h2.2" />
      </>
    ),
  },
  video: {
    size: [75, 67],
    art: (
      <>
        <circle cx="31.3" cy="12.5" r="11.1" /><circle cx="31.3" cy="12.5" r="5" />
        <circle cx="58.8" cy="12.5" r="11.1" /><circle cx="58.8" cy="12.5" r="5" />
        <path d="M17.3 40.3V31a3 3 0 0 1 3-3h50.3a3 3 0 0 1 3 3v31.4a3 3 0 0 1-3 3H20.3a3 3 0 0 1-3-3v-9.1L4.7 61.4a2.1 2.1 0 0 1-3.3-1.7V33.5a2.1 2.1 0 0 1 3.3-1.7z" />
        {square(64.8, 57.2, 7)}
      </>
    ),
  },
  photo: {
    size: [74, 55],
    art: (
      <>
        <rect x="1.4" y="8.6" width="71.2" height="45" rx="4.5" />
        <path d="M20.8 8.2l6.6-6.8h19.4l6.8 6.8" />
        <circle cx="37.2" cy="31" r="18.2" /><circle cx="37.2" cy="31" r="11" /><circle cx="64.7" cy="16.4" r="3.4" />
      </>
    ),
  },
  design: {
    size: [69, 60],
    art: (
      <>
        <rect x="1.4" y="27" width="21" height="31.4" rx="10.5" />
        <path d="M1.4 40.3h21M11.9 27v13.3M3.7 1.5h.1M8 1.5h10a4 4 0 0 1 0 8h-7.4a3.1 3.1 0 0 0 0 6.2H19a3 3 0 0 1 0 6h-3.4a4 4 0 0 0-3.7 5.3" />
        <path d="M32.2 10.5l6.6-9 6.6 9v44.4a3.5 3.5 0 0 1-3.5 3.5h-6.2a3.5 3.5 0 0 1-3.5-3.5zM32.2 10.5h13.2M32.2 48h13.2M36.5 20.5V48M41.3 10.5V48M36.5 15.5v.1" />
        <path d="M56.3 28v26a4.3 4.3 0 0 0 8.6 0V28M56.6 20.4C50.4 14 54.4 5 63.2 1.5 61.6 8 68 8.6 68 14.2c0 2.8-1.5 4.8-3.2 6.2" />
        <circle cx="60.6" cy="24" r="5" />
      </>
    ),
  },
};

function ServiceIcon({ icon, imageUrl }) {
  if (imageUrl) return <img src={assetUrl(imageUrl)} alt="" />;
  const { size: [width, height], art } = icons[icon] ?? icons.design;
  return (
    <svg width={`${width / 16}rem`} height={`${height / 16}rem`} viewBox={`0 0 ${width} ${height}`} fill="none" stroke="currentColor" strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {art}
    </svg>
  );
}

export default ServiceIcon;
