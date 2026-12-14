import { useAtomMount, useAtomValue } from "@effect/atom-react";
import { useEffect } from "react";

import { localThreadRunningAtom, runningThreadKeepAliveAtom } from "../../state/threads";

export function RunningThreadKeepAlive() {
  useAtomMount(runningThreadKeepAliveAtom);
  const running = useAtomValue(localThreadRunningAtom);
  // oxlint-disable-next-line t3code/no-unreasoned-state-sync -- tells the desktop main process, which asks before a quit stops local runs
  useEffect(() => {
    const bridge = window.desktopBridge;
    if (!running || bridge?.setLocalThreadsRunning === undefined) return;
    void bridge.setLocalThreadsRunning(true).catch(() => undefined);
    return () => {
      void bridge.setLocalThreadsRunning?.(false).catch(() => undefined);
    };
  }, [running]);
  return null;
}
