import type { Copy } from "@/i18n";

type Props = {
  copy: Copy;
};

/**
 * Visible, crawlable answers to the questions beginners actually search for.
 * Keeping them in the page (rather than only in structured data) is what makes
 * them useful to readers and quotable by answer engines.
 */
export function FaqSection({ copy }: Props) {
  return (
    <section className="faq" aria-labelledby="faq-title">
      <span className="eyebrow">{copy.faqEyebrow}</span>
      <h2 id="faq-title">{copy.faqTitle}</h2>
      <p className="faq-intro">{copy.faqIntro}</p>
      <div className="faq-list">
        {copy.faqs.map((item) => (
          <details key={item.question}>
            <summary>{item.question}</summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
