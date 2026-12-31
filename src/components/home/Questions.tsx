import Link from "next/link";
import { SectionHead } from "./SectionHead";
import styles from "./Questions.module.css";

/** Short versions of answers already on the FAQ and warranty pages. */
const questions = [
  { q: "Which battery fits my car?", a: "Send us the make, model, fuel and year on WhatsApp. We’ll confirm the right one and tell you where to buy it." },
  { q: "Gold or Silver?", a: "Gold comes with 36 months of warranty and suits heavier use. Silver has 24 months and costs less." },
  { q: "What’s best for long power cuts?", a: "A tall tubular battery. The 150 Ah runs 300 W for about 3 hours, and the 225 Ah for about 5." },
  { q: "Will you take my old battery?", a: "Your dealer handles the exchange. Ask for today’s value, since it usually brings the price down." },
  { q: "How do I claim the warranty?", a: "Take the battery, the invoice and the warranty card to the dealer you bought it from. They’ll test it and start the claim." },
  { q: "Do you deliver outside Madhya Pradesh?", a: "Yes, anywhere in India." },
];

export function Questions() {
  return (
    <>
      <SectionHead title="Frequently asked questions" />
      <div className={`container-x ${styles.list}`}>
        {questions.map((item, at) => (
          <details key={item.q} name="home-questions" open={at === 0} className={styles.item}>
            <summary>
              {item.q}
              <span aria-hidden="true" />
            </summary>
            <p>{item.a}</p>
          </details>
        ))}
      </div>
      <p className="mt-4 text-center">
        <Link href="/faq" className="inline-flex min-h-11 items-center text-[1.0625rem] font-semibold text-royal underline underline-offset-4">
          See all questions
        </Link>
      </p>
    </>
  );
}
