import { ReactNode } from "react";
import { BatteryFull, Signal, Wifi } from "lucide-react";
import { Device, DeviceFrameId, getDeviceOuterSize } from "@/lib/devices";

type DeviceFrameProps = {
  device: Device;
  scale: number;
  children: ReactNode;
};

type SideButton = {
  side: "left" | "right" | "top";
  offset: number;
  length: number;
};

const sideButtons: Record<DeviceFrameId, SideButton[]> = {
  "iphone-se": [
    { side: "left", offset: 110, length: 28 },
    { side: "left", offset: 165, length: 52 },
    { side: "left", offset: 230, length: 52 },
    { side: "right", offset: 165, length: 60 },
  ],
  "iphone-x": [
    { side: "left", offset: 110, length: 28 },
    { side: "left", offset: 170, length: 60 },
    { side: "left", offset: 245, length: 60 },
    { side: "right", offset: 190, length: 95 },
  ],
  "galaxy-s21": [
    { side: "right", offset: 160, length: 90 },
    { side: "right", offset: 280, length: 55 },
  ],
  "ipad-mini": [
    { side: "top", offset: 70, length: 50 },
    { side: "right", offset: 70, length: 40 },
    { side: "right", offset: 120, length: 40 },
  ],
  macbook: [],
};

const SideButtons = ({ frameId }: { frameId: DeviceFrameId }) => (
  <>
    {sideButtons[frameId].map(({ side, offset, length }) => (
      <span
        key={`${side}-${offset}`}
        className="absolute bg-neutral-700 rounded-sm"
        style={
          side === "top"
            ? { top: -3, right: offset, width: length, height: 3 }
            : { [side]: -3, top: offset, width: 3, height: length }
        }
      />
    ))}
  </>
);

// Hardware details drawn on top of the body: notches, cameras, speakers, home buttons.
const FrameDetails = ({ device }: { device: Device }) => {
  const { bezel } = device.frame;

  switch (device.id) {
    case "iphone-se":
      return (
        <>
          <span
            className="absolute left-1/2 -translate-x-1/2 w-[64px] h-[6px] rounded-full bg-neutral-700"
            style={{ top: bezel.top / 2 - 3 }}
          />
          <span
            className="absolute left-1/2 size-[10px] rounded-full bg-neutral-700"
            style={{ top: bezel.top / 2 - 5, marginLeft: -62 }}
          />
          <span
            className="absolute left-1/2 -translate-x-1/2 size-[58px] rounded-full border-2 border-neutral-600"
            style={{ bottom: bezel.bottom / 2 - 29 }}
          />
        </>
      );
    case "iphone-x":
      return (
        <span
          className="absolute left-1/2 -translate-x-1/2 w-[210px] h-[30px] bg-neutral-900 rounded-b-[20px] flex justify-center items-center gap-3"
          style={{ top: bezel.top }}
        >
          <span className="w-[48px] h-[5px] rounded-full bg-neutral-700" />
          <span className="size-[9px] rounded-full bg-neutral-700" />
        </span>
      );
    case "galaxy-s21":
      return (
        <span
          className="absolute left-1/2 -translate-x-1/2 size-[12px] rounded-full bg-neutral-950 ring-2 ring-neutral-800"
          style={{ top: bezel.top + 12 }}
        />
      );
    case "ipad-mini":
    case "macbook":
      return (
        <span
          className="absolute left-1/2 -translate-x-1/2 size-[8px] rounded-full bg-neutral-700"
          style={{ top: bezel.top / 2 - 4 }}
        />
      );
  }
};

// Sits in the notch / camera-hole area so the site starts below it, like on a real phone.
const StatusBar = ({ height, frameId }: { height: number; frameId: DeviceFrameId }) => (
  <div
    className={
      "flex shrink-0 justify-between items-center bg-white text-neutral-900 font-semibold " +
      (frameId === "iphone-x" ? "px-8 text-[15px]" : "px-6 text-[13px]")
    }
    style={{ height }}
  >
    <span>9:41</span>
    <span className="flex items-center gap-1">
      <Signal className="size-4" strokeWidth={2.5} />
      <Wifi className="size-4" strokeWidth={2.5} />
      <BatteryFull className="size-5" strokeWidth={2} />
    </span>
  </div>
);

const MacBookBase = ({ width, height }: { width: number; height: number }) => (
  <div
    className="relative bg-gradient-to-b from-neutral-300 to-neutral-400 rounded-b-[18px] shadow-md"
    style={{ width, height }}
  >
    <span className="absolute left-1/2 -translate-x-1/2 top-0 w-[16%] h-[8px] rounded-b-lg bg-neutral-400/80" />
  </div>
);

const DeviceFrame = ({ device, scale, children }: DeviceFrameProps) => {
  const outer = getDeviceOuterSize(device);
  const { bezel, bodyRadius, screenRadius, base, statusBar } = device.frame;

  // Layout is fixed so the screen (and the iframe inside it) keeps its place in
  // the tree across devices; switching device resizes the site instead of reloading it.
  return (
    <div
      className="relative mx-auto"
      style={{ width: outer.width * scale, height: outer.height * scale }}
    >
      <div
        className="absolute top-0 left-0 flex flex-col items-center"
        style={{
          width: outer.width,
          height: outer.height,
          transform: `scale(${scale})`,
          transformOrigin: "top left",
        }}
      >
        <div
          className="relative bg-neutral-900 ring-1 ring-neutral-600 shadow-2xl"
          style={{
            width: outer.bodyWidth,
            height: outer.bodyHeight,
            borderRadius: bodyRadius,
            paddingTop: bezel.top,
            paddingRight: bezel.right,
            paddingBottom: bezel.bottom,
            paddingLeft: bezel.left,
          }}
        >
          <div
            className="flex flex-col overflow-hidden bg-white"
            style={{
              width: device.width,
              height: device.height,
              borderRadius: screenRadius,
            }}
          >
            {statusBar ? (
              <StatusBar height={statusBar} frameId={device.id} />
            ) : null}
            <div className="relative flex-1 min-h-0">{children}</div>
          </div>
          <div className="absolute inset-0 pointer-events-none">
            <FrameDetails device={device} />
            <SideButtons frameId={device.id} />
          </div>
        </div>
        {base ? (
          <MacBookBase width={outer.width} height={base.height} />
        ) : null}
      </div>
    </div>
  );
};

export default DeviceFrame;
