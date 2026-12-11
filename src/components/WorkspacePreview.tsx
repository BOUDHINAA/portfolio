import { Component, lazy, Suspense, useRef, useState, type ReactNode } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, Monitor, X } from "lucide-react";
import { useTranslation } from "react-i18next";
import type { RoomSection } from "./DeveloperRoom";

const DeveloperRoom = lazy(() => import("./DeveloperRoom"));
const sections: RoomSection[] = ["projects", "about", "skills", "contact"];

class WorkspaceBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

export default function WorkspacePreview() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const destination = useRef<RoomSection | null>(null);

  const navigateTo = (section: RoomSection) => {
    destination.current = section;
    setOpen(false);
  };

  const focusDestination = (event: Event) => {
    const section = destination.current;
    destination.current = null;
    if (!section) return;
    event.preventDefault();
    requestAnimationFrame(() => {
      const target = document.getElementById(section);
      if (!target) return;
      const heading = target.querySelector<HTMLElement>("h2");
      if (heading) {
        heading.tabIndex = -1;
        heading.focus({ preventScroll: true });
      }
      if (location.hash !== "#" + section) history.pushState(null, "", "#" + section);
      target.scrollIntoView();
    });
  };

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger className="workspace-trigger">
        <Monitor size={17} aria-hidden="true" />
        {t("portfolio.workspace")}
        <ArrowUpRight size={14} aria-hidden="true" />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="workspace-overlay" />
        <Dialog.Content className="workspace-dialog" onCloseAutoFocus={focusDestination}>
          <div className="workspace-heading">
            <div>
              <Dialog.Title>{t("portfolio.workspace")}</Dialog.Title>
              <Dialog.Description>{t("portfolio.workspaceDescription")}</Dialog.Description>
            </div>
            <Dialog.Close className="workspace-close" aria-label={t("portfolio.closeWorkspace")}><X size={22} aria-hidden="true" /></Dialog.Close>
          </div>
          {open && (
            <WorkspaceBoundary fallback={<p className="workspace-loading" role="status">{t("portfolio.workspaceFallback")}</p>}>
              <Suspense fallback={<p className="workspace-loading" role="status">{t("portfolio.workspaceLoading")}</p>}>
                <DeveloperRoom onSelect={navigateTo} />
              </Suspense>
            </WorkspaceBoundary>
          )}
          <div className="workspace-dock">
            {sections.map(section => (
              <button key={section} type="button" onClick={() => navigateTo(section)}>
                {t("nav." + section)} <ArrowUpRight size={15} aria-hidden="true" />
              </button>
            ))}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
