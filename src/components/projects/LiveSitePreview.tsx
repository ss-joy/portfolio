import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ExternalLinkIcon,
  Laptop,
  Loader2,
  RotateCw,
  Smartphone,
  Tablet,
} from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  defaultDevice,
  Device,
  DeviceKind,
  devices,
  getDeviceOuterSize,
} from "@/lib/devices";
import DeviceFrame from "./DeviceFrame";

type LiveSitePreviewProps = {
  url: string;
  projectName: string;
};

const deviceIcons: Record<DeviceKind, typeof Smartphone> = {
  phone: Smartphone,
  tablet: Tablet,
  laptop: Laptop,
};

// Tracks the space available for the device so it can be scaled to fit.
const useStageSize = () => {
  const stageRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setSize({ width, height });
    });
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  return { stageRef, size };
};

const LiveSitePreview = ({ url, projectName }: LiveSitePreviewProps) => {
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [reloadKey, setReloadKey] = useState<number>(0);
  const [device, setDevice] = useState<Device>(defaultDevice);
  const { stageRef, size } = useStageSize();
  const outer = getDeviceOuterSize(device);
  const scale = Math.min(1, size.width / outer.width, size.height / outer.height);

  const reload = () => {
    setIsLoading(true);
    setReloadKey((k) => k + 1);
  };

  const handleDeviceChange = (id: string) => {
    const next = devices.find((d) => d.id === id);
    if (next) setDevice(next);
  };

  return (
    <div className="p-2 md:p-4 bg-white rounded-xl">
      <div className="flex items-center gap-2 mb-2 px-2 py-1 rounded-md bg-sky-50 text-sky-700">
        <span className="flex-1 truncate text-sm">{url}</span>
        <button
          type="button"
          onClick={reload}
          aria-label="Reload site"
          className="p-1 rounded hover:bg-sky-100"
        >
          <RotateCw className="size-4 stroke-sky-600" />
        </button>
        <Link
          href={url}
          target="_blank"
          aria-label="Open site in new tab"
          className="p-1 rounded hover:bg-sky-100"
        >
          <ExternalLinkIcon className="size-4 stroke-sky-600" />
        </Link>
      </div>

      <div className="flex flex-wrap justify-center items-center gap-2 mb-2">
        <Tabs value={device.id} onValueChange={handleDeviceChange}>
          <TabsList className="flex-wrap h-auto bg-sky-50 text-sky-600">
            {devices.map((d) => {
              const Icon = deviceIcons[d.kind];
              return (
                <TabsTrigger
                  key={d.id}
                  value={d.id}
                  className="gap-1.5 data-[state=active]:bg-sky-600 data-[state=active]:text-white"
                >
                  <Icon className="size-4" />
                  {d.name}
                </TabsTrigger>
              );
            })}
          </TabsList>
        </Tabs>
        <span className="text-xs text-slate-500 tabular-nums">
          {device.width} × {device.height}
        </span>
      </div>

      <div
        ref={stageRef}
        className="flex justify-center items-center w-full h-[75vh] p-4 rounded-md bg-gradient-to-b from-sky-50 to-sky-100/60"
      >
        {scale > 0 ? (
          <DeviceFrame device={device} scale={scale}>
            <iframe
              key={reloadKey}
              src={url}
              title={`${projectName} live site`}
              onLoad={() => setIsLoading(false)}
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full"
            />
            {isLoading ? (
              <div className="absolute inset-0 flex justify-center items-center bg-white">
                <Loader2 className="size-16 animate-spin stroke-sky-600" />
              </div>
            ) : null}
          </DeviceFrame>
        ) : null}
      </div>

      {/* Browsers don't report a blocked embed to the parent page, so always offer a way out. */}
      <p className="mt-2 text-center text-sm text-slate-600">
        Site not loading?{" "}
        <Link href={url} target="_blank" className="text-sky-600 underline">
          Open it in a new tab
        </Link>
      </p>
    </div>
  );
};

export default LiveSitePreview;
