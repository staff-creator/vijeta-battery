import Image from "next/image";
import san from "../../../public/home/range/san-100.webp";
import { SectionHead } from "./SectionHead";
import styles from "./Papers.module.css";

/**
 * What a buyer can ask for in writing. Each line is already stated on the FAQ,
 * the warranty page or the cell's own label. When the client sends scans of the
 * certificates, add them here.
 */
const papers = [
  { title: "IS 1651", copy: "The Indian Standard our industrial cells are built to. It’s printed on the label." },
  { title: "Test reports", copy: "Ask us for the test reports before you order." },
  { title: "Warranty card", copy: "36 months on Gold, 24 on Silver, with your invoice." },
  { title: "Inspection", copy: "Bulk buyers can check their lot before it leaves us." },
];

export function Papers() {
  return (
    <>
      <SectionHead title="Get it in writing">Ask for the paperwork before you pay. We&rsquo;ll send it.</SectionHead>
      <div className={`container-x ${styles.grid}`}>
        <figure className={styles.label}>
          <Image src={san} alt="Label on a SAN 100 cell: 2 V, 100 Ah, as per IS 1651, made by Vijeta Accumulators and New Technologies" sizes="(max-width: 1023px) 90vw, 620px" className={styles.zoom} />
        </figure>
        <ul className={styles.list}>
          {papers.map((paper) => (
            <li key={paper.title}>
              <h3>{paper.title}</h3>
              <p>{paper.copy}</p>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
