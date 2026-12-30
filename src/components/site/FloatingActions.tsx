"use client";

import { useEffect, useState } from "react";
import { ChatMark } from "@/components/site/ChatMark";
import { openChat, useChat, useFormInView, whatsappHref } from "@/components/site/chatStore";
import { WhatsAppIcon } from "@/components/ui/Icons";
import styles from "./chat.module.css";

/** Chat and WhatsApp as one control. Tablets and up; phones have PhoneBar. */
export function FloatingActions() {
  const { open, messages } = useChat();
  const hidden = useFormInView() || open;

  // Reading down the page: fold the words away so the control covers less. Scrolling back up brings them out.
  const [folded, setFolded] = useState(false);
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const now = window.scrollY;
      if (Math.abs(now - last) < 24) return;
      setFolded(now > last && now > 300);
      last = now;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div inert={hidden} className={`${styles.unit} ${hidden ? styles.away : ""} ${folded ? styles.folded : ""}`}>
      <div className={styles.case}>
        <button type="button" aria-haspopup="dialog" onClick={(event) => openChat(event.currentTarget)} className={styles.ask}>
          <ChatMark className="h-8 w-8" cellClassName={styles.cell} />
          <span className={styles.words}>{messages.length ? "Back to your chat" : "Ask us a question"}</span>
        </button>
        <a href={whatsappHref(messages)} target="_blank" rel="noopener noreferrer" aria-label="Message Vijeta on WhatsApp" className={`${styles.wa} ${styles.unitWa}`}>
          <WhatsAppIcon className="h-11 w-11" />
        </a>
      </div>
    </div>
  );
}
