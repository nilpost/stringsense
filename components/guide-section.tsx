import type { Copy } from "@/i18n";

type Props = {
  copy: Copy;
};

/** Three-step explainer for a player's first tune-up. */
export function GuideSection({ copy }: Props) {
  const steps = [
    { number: "01", icon: "●", title: copy.step1Title, text: copy.step1Text },
    { number: "02", icon: "〰", title: copy.step2Title, text: copy.step2Text },
    { number: "03", icon: "✓", title: copy.step3Title, text: copy.step3Text },
  ];

  return (
    <section className="guide" id="guide">
      <span className="eyebrow">{copy.guideEyebrow}</span>
      <h2>
        {copy.guideA}
        <br />
        {copy.guideB}
      </h2>
      <div className="steps">
        {steps.map((step) => (
          <article key={step.number}>
            <span>{step.number}</span>
            <div className="step-icon" aria-hidden="true">
              {step.icon}
            </div>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
