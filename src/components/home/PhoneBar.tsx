"use client";

import { ChatMark } from "@/components/site/ChatMark";
import styles from "@/components/site/chat.module.css";
import { openChat, useChat, useFormInView, whatsappHref } from "@/components/site/chatStore";
import { PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { site } from "@/lib/site";

const action = "flex min-h-12 items-center justify-center gap-1.5 rounded-[8px] text-[1.0625rem] font-semibold";

/** Call, WhatsApp and chat, always under the thumb. Phones only. Steps aside while an enquiry form is on screen. */
export function PhoneBar() {
  const { open, messages } = useChat();
  const hidden = useFormInView() || open;

  return (
    <div
      data-phone-bar
      inert={hidden}
      className={`fixed inset-x-0 bottom-0 z-40 grid grid-cols-[4fr_6fr_4fr] gap-2 border-t border-line bg-white px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] sm:hidden ${styles.bar} ${hidden ? styles.barAway : ""}`}
    >
      <a href={`tel:${site.phonePrimary}`} className={`${action} border-2 border-royal text-royal active:bg-mist`}>
        <PhoneIcon className="h-5 w-5" />
        Call
      </a>
      <a href={whatsappHref(messages)} target="_blank" rel="noopener noreferrer" className={`${action} ${styles.wa}`}>
        <WhatsAppIcon className="h-7 w-7" />
        WhatsApp
      </a>
      <button type="button" aria-haspopup="dialog" onClick={(event) => openChat(event.currentTarget)} className={`${action} bg-royal text-white active:bg-royal-deep`}>
        <ChatMark className="h-6 w-6" />
        Chat
      </button>
    </div>
  );
}
