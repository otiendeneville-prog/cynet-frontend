import { ProgressProvider, useProgress } from "@bprogress/react";
import { useRouterState } from "@tanstack/react-router";
import { useEffect } from "react";

export default function NavigationProgress() {
  return (
    <ProgressProvider color="#00A0D1" height="3.5px">
      <NavigationProgressUI />
    </ProgressProvider>
  );
}

function NavigationProgressUI() {
  const { status } = useRouterState();
  const { start, stop } = useProgress();

  useEffect(() => {
    if (status === "pending") {
      start();
    }
    if (status === "idle") {
      stop();
    }
  }, [status, start, stop]);

  return <></>;
}
