export type DeviceKind = "phone" | "tablet" | "laptop";

export type DeviceFrameId =
  | "iphone-se"
  | "iphone-x"
  | "galaxy-s21"
  | "ipad-mini"
  | "macbook";

export type Device = {
  id: DeviceFrameId;
  name: string;
  kind: DeviceKind;
  // CSS viewport size the embedded site is rendered at.
  width: number;
  height: number;
  frame: {
    bezel: { top: number; right: number; bottom: number; left: number };
    bodyRadius: string;
    screenRadius: string;
    // Height of the status bar that keeps the site clear of a notch or camera hole.
    statusBar?: number;
    // Laptop base drawn under the lid; overhang is how far it sticks out on each side.
    base?: { height: number; overhang: number };
  };
};

export const devices: Device[] = [
  {
    id: "iphone-se",
    name: "iPhone SE",
    kind: "phone",
    width: 375,
    height: 667,
    frame: {
      bezel: { top: 92, right: 18, bottom: 92, left: 18 },
      bodyRadius: "56px",
      screenRadius: "4px",
    },
  },
  {
    id: "iphone-x",
    name: "iPhone X",
    kind: "phone",
    width: 375,
    height: 812,
    frame: {
      bezel: { top: 14, right: 14, bottom: 14, left: 14 },
      bodyRadius: "58px",
      screenRadius: "44px",
      statusBar: 44,
    },
  },
  {
    id: "galaxy-s21",
    name: "Galaxy S21",
    kind: "phone",
    width: 360,
    height: 800,
    frame: {
      bezel: { top: 12, right: 10, bottom: 12, left: 10 },
      bodyRadius: "40px",
      screenRadius: "32px",
      statusBar: 36,
    },
  },
  {
    id: "ipad-mini",
    name: "iPad Mini",
    kind: "tablet",
    width: 768,
    height: 1024,
    frame: {
      bezel: { top: 28, right: 28, bottom: 28, left: 28 },
      bodyRadius: "40px",
      screenRadius: "14px",
    },
  },
  {
    id: "macbook",
    name: "MacBook",
    kind: "laptop",
    width: 1440,
    height: 900,
    frame: {
      bezel: { top: 28, right: 20, bottom: 22, left: 20 },
      bodyRadius: "22px 22px 6px 6px",
      screenRadius: "4px",
      base: { height: 26, overhang: 110 },
    },
  },
];

export const defaultDevice = devices.find((d) => d.id === "macbook")!;

// Full outer size of a device (body plus base), before any scaling.
export const getDeviceOuterSize = ({ width, height, frame }: Device) => {
  const { bezel, base } = frame;
  const bodyWidth = width + bezel.left + bezel.right;
  const bodyHeight = height + bezel.top + bezel.bottom;
  return {
    bodyWidth,
    bodyHeight,
    width: bodyWidth + (base ? base.overhang * 2 : 0),
    height: bodyHeight + (base ? base.height : 0),
  };
};
