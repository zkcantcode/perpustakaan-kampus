import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { ArrowLeft, ArrowRight, ChevronRight } from "lucide-react";
import { FLOW_NOTE, FLOW_STEPS, type FlowStep } from "../data/flow";
import { PageContainer } from "../components/layout/PageContainer";
import { Chip } from "../components/ui/Chip";
import { NumberBadge, type BadgeTone } from "../components/ui/NumberBadge";
import { SectionHeading } from "../components/ui/SectionHeading";
import { TerminalExchangeView } from "../components/ui/TerminalExchangeView";
import { TerminalWindow } from "../components/ui/TerminalWindow";

const STEP_TONES: readonly BadgeTone[] = ["lime", "sky", "pink", "lavender"];

function stepNumber(index: number): string {
  return String(index + 1).padStart(2, "0");
}

function Snippet({
  step,
  label,
  animated = false,
}: {
  step: FlowStep;
  label: string;
  animated?: boolean;
}) {
  const startIndices = step.exchanges.reduce<number[]>((acc, _exchange, index) => {
    const prev = index === 0 ? 0 : acc[index - 1] + 1 + step.exchanges[index - 1].output.length;
    return [...acc, prev];
  }, []);
  const totalLines = step.exchanges.reduce((sum, ex) => sum + 1 + ex.output.length, 0);

  return (
    <TerminalWindow
      title="perpustakaan.py"
      badge={label}
      bodyClassName="snippet-frame__body max-h-[340px]"
      bodyAriaLabel={`Cuplikan terminal langkah ${label}`}
      bodyTabIndex={0}
    >
      {step.exchanges.map((exchange, index) => (
        <TerminalExchangeView
          key={index}
          exchange={exchange}
          animated={animated}
          startIndex={startIndices[index] ?? 0}
        />
      ))}
      {animated ? (
        <div
          className="flow-terminal-cursor terminal-stream-line"
          style={{ "--term-line": totalLines } as CSSProperties}
          aria-hidden="true"
        >
          <span className="catalog-card__prompt-sign">&gt;</span>
          <span className="catalog-card__cursor" />
        </div>
      ) : null}
    </TerminalWindow>
  );
}

export function FlowSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<"next" | "prev">("next");
  const [mobileActive, setMobileActive] = useState(0);
  const stepRefs = useRef<Array<HTMLLIElement | null>>([]);

  // Di bawah 900px keempat langkah tampil bertumpuk (selaras dengan CSS).
  // Listener scroll hanya dipasang pada viewport < 900px agar desktop nol overhead.
  useEffect(() => {
    if (typeof window.matchMedia !== "function") return;
    const desktopQuery = window.matchMedia("(min-width: 900px)");
    let frame = 0;
    let listening = false;

    const update = () => {
      frame = 0;
      const marker = window.innerHeight * 0.36;
      let current = 0;
      stepRefs.current.forEach((element, index) => {
        if (!element) return;
        if (element.getBoundingClientRect().top <= marker) current = index;
      });
      setMobileActive((previous) => (previous === current ? previous : current));
    };

    const schedule = () => {
      if (frame === 0) frame = window.requestAnimationFrame(update);
    };

    const attach = () => {
      if (listening) return;
      listening = true;
      update();
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule, { passive: true });
    };

    const detach = () => {
      if (!listening) return;
      listening = false;
      if (frame !== 0) {
        window.cancelAnimationFrame(frame);
        frame = 0;
      }
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };

    const syncMode = () => {
      if (desktopQuery.matches) detach();
      else attach();
    };

    syncMode();
    desktopQuery.addEventListener("change", syncMode);

    return () => {
      desktopQuery.removeEventListener("change", syncMode);
      detach();
    };
  }, []);

  const selectStep = (next: number) => {
    if (next === activeIndex || next < 0 || next >= FLOW_STEPS.length) return;
    setDirection(next > activeIndex ? "next" : "prev");
    setActiveIndex(next);
  };

  const jumpToStep = (index: number) => {
    setMobileActive(index);
    const element = stepRefs.current[index];
    if (!element) return;
    const reduce =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    element.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  const activeStep = FLOW_STEPS[activeIndex];

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next: number;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      next = (index + 1) % FLOW_STEPS.length;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      next = (index - 1 + FLOW_STEPS.length) % FLOW_STEPS.length;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = FLOW_STEPS.length - 1;
    } else {
      return;
    }
    event.preventDefault();
    selectStep(next);
    document.getElementById(`flow-tab-${next}`)?.focus();
  };

  const mobileProgress =
    FLOW_STEPS.length > 1 ? mobileActive / (FLOW_STEPS.length - 1) : 1;

  return (
    <section id="cara-kerja" aria-labelledby="cara-kerja-heading" className="section-y">
      <PageContainer>
        <SectionHeading
          id="cara-kerja-heading"
          nomor="01"
          label="Cara kerja"
          lines={["DARI MASUK SAMPAI", "MENGEMBALIKAN BUKU"]}
          intro="Empat langkah dari terminal, dengan keluaran asli program di tiap langkah."
        />

        <div className="flow-layout" data-reveal>
          <div
            className="flow-tabs"
            role="tablist"
            aria-label="Langkah penggunaan program"
            aria-orientation="vertical"
            style={
              {
                "--active-index": activeIndex,
                "--tab-count": FLOW_STEPS.length,
              } as CSSProperties
            }
          >
            <span className="flow-tabs__bg" aria-hidden="true" />
            <span className="flow-tabs__rail" aria-hidden="true" />
            {FLOW_STEPS.map((step, index) => (
              <button
                key={step.id}
                id={`flow-tab-${index}`}
                type="button"
                role="tab"
                aria-selected={activeIndex === index}
                aria-controls="flow-panel"
                tabIndex={activeIndex === index ? 0 : -1}
                className="flow-tab"
                onClick={() => selectStep(index)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
              >
                <NumberBadge tone={STEP_TONES[index % STEP_TONES.length]}>
                  {stepNumber(index)}
                </NumberBadge>
                <span className="flow-tab__title">{step.title}</span>
                <ChevronRight
                  size={16}
                  strokeWidth={2}
                  className="flow-tab__arrow"
                  aria-hidden="true"
                />
              </button>
            ))}
          </div>

          <div
            id="flow-panel"
            role="tabpanel"
            aria-labelledby={`flow-tab-${activeIndex}`}
            className="flow-detail"
          >
            <div className="flow-detail__bar">
              <Chip tone="lime" className="flow-detail__label">
                {`Langkah ${activeIndex + 1} dari ${FLOW_STEPS.length}`}
              </Chip>

              <div className="flow-progress" aria-hidden="true">
                {FLOW_STEPS.map((step, index) => (
                  <span
                    key={step.id}
                    className={`flow-progress__seg${
                      index <= activeIndex ? " flow-progress__seg--filled" : ""
                    }${index === activeIndex ? " flow-progress__seg--current" : ""}`}
                  />
                ))}
              </div>

              <div className="flow-pager" role="group" aria-label="Navigasi langkah">
                <button
                  type="button"
                  className="flow-pager__btn"
                  disabled={activeIndex === 0}
                  onClick={() => selectStep(activeIndex - 1)}
                  aria-label="Langkah sebelumnya"
                >
                  <ArrowLeft size={16} strokeWidth={2} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="flow-pager__btn"
                  disabled={activeIndex === FLOW_STEPS.length - 1}
                  onClick={() => selectStep(activeIndex + 1)}
                  aria-label="Langkah berikutnya"
                >
                  <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
                </button>
              </div>
            </div>

            <div key={activeIndex} className="animate-step" data-dir={direction}>
              <h3 className="type-sub mt-3">{activeStep.title}</h3>
              <p className="flow-detail__desc">{activeStep.description}</p>
              <div className="flow-snippet">
                <Snippet step={activeStep} label={`Langkah ${activeIndex + 1}`} animated />
              </div>
            </div>
            <p className="flow-note">{FLOW_NOTE}</p>
          </div>
        </div>

        <div className="flow-mobile-nav" role="group" aria-label="Lompat ke langkah">
          {FLOW_STEPS.map((step, index) => (
            <button
              key={step.id}
              type="button"
              className="flow-mobile-jump"
              aria-current={mobileActive === index ? "step" : undefined}
              onClick={() => jumpToStep(index)}
            >
              <NumberBadge tone={STEP_TONES[index % STEP_TONES.length]}>
                {stepNumber(index)}
              </NumberBadge>
              <span>{step.title}</span>
            </button>
          ))}
        </div>

        <ol
          className="flow-steps-mobile"
          style={{ "--mobile-progress": mobileProgress } as CSSProperties}
        >
          {FLOW_STEPS.map((step, index) => (
            <li
              key={step.id}
              ref={(node) => {
                stepRefs.current[index] = node;
              }}
              className={`flow-step${mobileActive === index ? " flow-step--active" : ""}${
                index < mobileActive ? " flow-step--passed" : ""
              }`}
            >
              <div className="flow-step__head">
                <NumberBadge tone={STEP_TONES[index % STEP_TONES.length]}>
                  {stepNumber(index)}
                </NumberBadge>
                <h3 className="type-sub">{step.title}</h3>
              </div>
              <p className="flow-step__desc">{step.description}</p>
              <div className="flow-snippet">
                <Snippet step={step} label={`Langkah ${index + 1}`} />
              </div>
            </li>
          ))}
        </ol>
        <p className="flow-note flow-note--mobile">{FLOW_NOTE}</p>
      </PageContainer>
    </section>
  );
}
