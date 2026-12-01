import * as React from "react";
import { SubmitButton, Spinner, LoadingState, type SubmitStatus } from "@rekodo/react";

export function SubmitStateDemo() {
  const [status, setStatus] = React.useState<SubmitStatus>("idle");
  const [barsStatus, setBarsStatus] = React.useState<SubmitStatus>("idle");

  const triggerSubmit = (
    setter: React.Dispatch<React.SetStateAction<SubmitStatus>>,
    outcome: "success" | "error"
  ) => {
    setter("loading");
    setTimeout(() => {
      setter(outcome);
      setTimeout(() => setter("idle"), 1800);
    }, 1200);
  };

  return (
    <div className="space-y-8">
      {/* Stateful Submit Buttons */}
      <div className="space-y-3">
        <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
          SubmitButton Lifecycle
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <SubmitButton
            type="button"
            status={status}
            loadingText="Publishing..."
            successText="Published"
            onClick={() => triggerSubmit(setStatus, "success")}
          >
            Publish Release
          </SubmitButton>

          <SubmitButton
            type="button"
            variant="brutalist"
            spinnerVariant="bars"
            status={barsStatus}
            loadingText="Uploading..."
            errorText="Upload Failed"
            onClick={() => triggerSubmit(setBarsStatus, "error")}
          >
            Simulate Error
          </SubmitButton>

          <SubmitButton
            type="button"
            variant="outline"
            status="loading"
            spinnerVariant="dots"
            loadingText="Syncing..."
          >
            Sync
          </SubmitButton>
        </div>
      </div>

      {/* Spinners */}
      <div className="space-y-3 border-t border-zinc-200/80 dark:border-zinc-800/80 pt-6">
        <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
          Spinner Variants
        </p>
        <div className="flex flex-wrap items-center gap-6 text-violet-400">
          <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
            <Spinner variant="ring" className="text-violet-400" />
            <span>ring</span>
          </div>
          <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
            <Spinner variant="bars" className="text-violet-400" />
            <span>bars</span>
          </div>
          <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
            <Spinner variant="dots" className="text-violet-400" />
            <span>dots</span>
          </div>
        </div>
      </div>

      {/* LoadingState Surfaces */}
      <div className="space-y-4 border-t border-zinc-200/80 dark:border-zinc-800/80 pt-6">
        <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
          LoadingState
        </p>
        <div className="flex justify-start">
          <LoadingState variant="inline" label="Fetching setlist..." />
        </div>
        <LoadingState
          variant="card"
          label="Loading Tape Archive"
          description="Connecting to Shimokitazawa Shelter catalog..."
        />
      </div>
    </div>
  );
}
