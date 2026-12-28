"use client";

import { m, useInView, useReducedMotion } from "framer-motion";
import { ArrowRight, Pause, Play } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import type { Flow, Outcome } from "@/data/projects";
import { cn } from "@/lib/cn";

export type TraceSystem = {
  slug: string;
  label: string;
  title: string;
  flow: Flow;
  outcome?: Outcome;
};

const STEP_MS = 1500;

/** Hero visual: walks through the real steps of one project at a time. */
export function SystemTrace({ systems }: { systems: TraceSystem[] }) {
  const [selected, setSelected] = useState(0);
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const inView = useInView(panelRef);
  const reducedMotion = useReducedMotion();

  const system = systems[selected];
  const stepCount = system?.flow.steps.length ?? 0;
  const running = inView && !paused && !reducedMotion;

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => setStep((value) => (value + 1) % stepCount), STEP_MS);
    return () => clearInterval(timer);
  }, [running, stepCount, selected]);

  if (!system) return null;

  function select(index: number) {
    setSelected(index);
    setStep(0);
  }

  function onTabKeyDown(event: KeyboardEvent) {
    const move = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!move) return;
    event.preventDefault();
    const next = (selected + move + systems.length) % systems.length;
    select(next);
    tabRefs.current[next]?.focus();
  }

  return (
    <div
      ref={panelRef}
      className="overflow-hidden rounded-2xl border border-line bg-surface/70 shadow-2xl shadow-black/20 backdrop-blur-md"
    >
      <div
        role="tablist"
        aria-label="Systems I have built"
        onKeyDown={onTabKeyDown}
        className="flex border-b border-line px-1.5"
      >
        {systems.map(({ slug, label }, index) => (
          <button
            key={slug}
            ref={(element) => {
              tabRefs.current[index] = element;
            }}
            type="button"
            role="tab"
            id={`trace-tab-${slug}`}
            aria-selected={index === selected}
            aria-controls="trace-panel"
            tabIndex={index === selected ? 0 : -1}
            onClick={() => select(index)}
            className={cn(
              "relative min-h-12 flex-auto px-1 text-[0.8125rem] font-medium min-[360px]:whitespace-nowrap sm:flex-1 sm:px-2 transition-colors -outline-offset-2 sm:text-sm",
              index === selected ? "text-text" : "text-muted hover:text-text",
            )}
          >
            {label}
            {index === selected && <span className="absolute inset-x-3 bottom-0 h-px bg-accent" />}
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id="trace-panel"
        aria-labelledby={`trace-tab-${system.slug}`}
        className="px-5 pt-5 pb-4 sm:px-6"
      >
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm text-muted">{system.flow.name}</p>
          {!reducedMotion && (
            <button
              type="button"
              onClick={() => setPaused((value) => !value)}
              aria-label={paused ? "Play animation" : "Pause animation"}
              className="-my-2 -mr-2 grid size-11 place-items-center rounded-lg text-muted transition-colors hover:bg-raised hover:text-text"
            >
              {paused ? <Play className="size-4" aria-hidden="true" /> : <Pause className="size-4" aria-hidden="true" />}
            </button>
          )}
        </div>

        <ol className="mt-4">
          {system.flow.steps.map((nodes, index) => {
            const isActive = index === step && !reducedMotion;
            const isLast = index === stepCount - 1;
            return (
              <li key={nodes[0].title} className="relative flex min-h-[4.25rem] gap-4 last:min-h-12">
                {!isLast && (
                  <span aria-hidden="true" className="absolute top-5 bottom-[-0.25rem] left-[0.34rem] w-px bg-line-strong">
                    {isActive && running && (
                      <m.span
                        key={`${system.slug}-${step}`}
                        className="absolute inset-0 origin-top bg-accent"
                        initial={{ scaleY: 0 }}
                        animate={{ scaleY: 1 }}
                        transition={{ duration: STEP_MS / 1000, ease: "linear" }}
                      />
                    )}
                  </span>
                )}
                <span
                  aria-hidden="true"
                  className={cn(
                    "relative mt-1.5 size-3 shrink-0 rounded-full border transition-all duration-300",
                    isActive ? "border-accent bg-accent ring-4 ring-accent-soft" : "border-line-strong bg-surface",
                  )}
                />
                <span className="min-w-0">
                  <span
                    className={cn(
                      "block font-medium transition-colors duration-300",
                      isActive ? "text-accent" : "text-text",
                    )}
                  >
                    {nodes.map((node) => node.title).join(" + ")}
                  </span>
                  <span className="mt-0.5 block text-sm leading-snug text-muted">
                    {nodes.flatMap((node) => node.detail ?? []).join(", ")}
                  </span>
                </span>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-t border-line px-5 py-3 text-sm sm:px-6">
        {system.outcome && (
          <p className="text-muted">
            <span className="font-semibold text-text">{system.outcome.value}</span> {system.outcome.label}
          </p>
        )}
        <Link
          href={`/projects/${system.slug}`}
          aria-label={`Read more about ${system.title}`}
          className="inline-flex min-h-11 items-center gap-1.5 font-medium text-accent hover:underline"
        >
          See how it works <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
