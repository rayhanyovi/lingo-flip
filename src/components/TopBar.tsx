"use client";

import { BookOpen, Info, Menu, Settings, Upload } from "lucide-react";
import Button from "./ui/Button";
import ThemeToggle from "./ThemeToggle";
import { useEffect, useRef, useState } from "react";
import Drawer from "./ui/Drawer";
import { isMobile } from "@/utils/device";

type TopBarProps = {
  showAbout: boolean;
  setShowAbout: (show: boolean) => void;
  showSettings: boolean;
  setShowSettings: (show: boolean) => void;
  onFile: (file: File) => void;
};

const ACTIONS = [
  {
    key: "about",
    label: "About",
    icon: <Info size={16} />,
    onClick: (setShowAbout: (s: boolean) => void) => () => setShowAbout(true),
    render: true,
  },
  {
    key: "settings",
    label: "Settings",
    icon: <Settings size={16} />,
    onClick: (setShowSettings: (s: boolean) => void) => () =>
      setShowSettings(true),
    render: true,
  },
  {
    key: "import",
    label: "Import CSV/JSON",
    icon: <Upload size={16} />,
    onClick:
      (_: any, __: any, fileRef: React.RefObject<HTMLInputElement>) => () =>
        fileRef.current?.click(),
    render: true,
  },
];

export default function TopBar({
  showAbout,
  setShowAbout,
  showSettings,
  setShowSettings,
  onFile,
}: TopBarProps) {
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Avoid SSR/CSR markup mismatch by branching only after mount
  useEffect(() => {
    setMounted(true);
  }, []);

  // Render for mobile, show drawer if needed
  if (mounted && isMobile()) {
    return (
      <>
        <header className="sticky top-0 z-20 px-4">
          <div className="neo-surface neo-border max-w-6xl mx-auto my-3 px-4 py-3 rounded-[var(--radius-lg)]">
            <div className="flex items-center gap-3">
              <div className="font-semibold">Korean Flashcards</div>
              <div className="ml-auto md:hidden">
                <Button
                  onClick={() => setOpen(true)}
                  className="!px-3"
                  aria-label="Open menu"
                  type="button"
                >
                  <Menu size={18} />
                </Button>
              </div>
            </div>
          </div>
        </header>

        <Drawer open={open} onOpenChange={setOpen} side="right" title="Menu">
          <ul className="flex flex-col md:hidden">
            <TopBarContent
              setShowAbout={setShowAbout}
              setShowSettings={setShowSettings}
              fileRef={fileRef as React.RefObject<HTMLInputElement>}
              onFile={onFile}
              setOpen={setOpen}
              actions={ACTIONS}
              isMobile={true}
            />
          </ul>
        </Drawer>
      </>
    );
  }

  // Render for desktop
  return (
    <header className="sticky top-0 z-20 px-4">
      <div className="neo-surface neo-border max-w-6xl mx-auto my-3 px-4 py-3 rounded-[var(--radius-lg)]">
        <TopBarContent
          setShowAbout={setShowAbout}
          setShowSettings={setShowSettings}
          fileRef={fileRef as React.RefObject<HTMLInputElement>}
          onFile={onFile}
          setOpen={setOpen}
          actions={ACTIONS}
          isMobile={false}
        />
      </div>
    </header>
  );
}

type TopBarContentProps = {
  setShowAbout: (show: boolean) => void;
  setShowSettings: (show: boolean) => void;
  fileRef: React.RefObject<HTMLInputElement>;
  onFile: (file: File) => void;
  setOpen: (open: boolean) => void;
  actions: typeof ACTIONS;
  isMobile: boolean;
};

const TopBarContent = ({
  setShowAbout,
  setShowSettings,
  fileRef,
  onFile,
  setOpen,
  actions,
  isMobile,
}: TopBarContentProps) => {
  // unified onClick handlers based on array
  const actionHandlers = {
    about: () => actions[0].onClick(setShowAbout, setShowSettings, fileRef),
    settings: () => actions[1].onClick(setShowAbout, setShowSettings, fileRef),
    import: () => actions[2].onClick(setShowAbout, setShowSettings, fileRef),
  };

  return (
    <>
      {actions.map((act) => {
        if (act.key === "import") {
          return isMobile ? (
            <span key={act.key}>
              <div
                onClick={actionHandlers[act.key]}
                className="!px-3 flex flex-row items-center gap-3 py-2 border-b border-b-[color:var(--border)]"
              >
                {act.icon}
                {act.label}
              </div>
              <input
                ref={fileRef}
                type="file"
                accept=".csv,.json"
                hidden
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) onFile(file);
                  // To allow uploading the same file again consecutively
                  (e.target as HTMLInputElement).value = "";
                }}
              />
            </span>
          ) : (
            <span key={act.key}>
              <Button onClick={actionHandlers[act.key]} className="!px-3">
                {act.icon}
                {act.label}
              </Button>
              <input
                ref={fileRef}
                type="file"
                accept=".csv,.json"
                hidden
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) onFile(file);
                  (e.target as HTMLInputElement).value = "";
                }}
              />
            </span>
          );
        } else {
          return isMobile ? (
            <div
              key={act.key}
              onClick={() => {
                const handler =
                  actionHandlers[act.key as keyof typeof actionHandlers];
                if (typeof handler === "function") {
                  alert("WAK");
                  handler();
                }
              }}
              className="!px-3 flex flex-row items-center gap-3 py-2 border-b border-b-[color:var(--border)]"
            >
              {act.icon}
              {act.label}
            </div>
          ) : (
            <Button
              key={act.key}
              onClick={() => {
                const handler =
                  actionHandlers[act.key as keyof typeof actionHandlers];
                if (typeof handler === "function") {
                  handler();
                }
              }}
              className="!px-3"
            >
              {act.icon}
              {act.label}
            </Button>
          );
        }
      })}
      <ThemeToggle />
    </>
  );
};
