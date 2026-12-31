import Image from "next/image";
import type { ReactNode } from "react";
import tall from "../../../public/home/range/tall-150.webp";
import styles from "./WhatsAppLaptop.module.css";

export type Message = { mine: boolean; text: string; time: string; photo?: boolean };

const others: { name: string; text: string; time: string; group?: boolean; unread?: number; sent?: boolean; tint: string }[] = [
  { name: "Mummy", text: "Light gayi kya wahan?", time: "10:58", unread: 2, tint: "#f3c9d6" },
  { name: "Flat owners A wing", text: "Suresh: Power cut till 2 today", time: "10:41", group: true, unread: 5, tint: "#cfe0f7" },
  { name: "Rahul", text: "Haan bhai, done", time: "09:15", sent: true, tint: "#ddd3f3" },
  { name: "Sunday cricket", text: "Amit: 7 am sharp", time: "08:02", group: true, tint: "#cdebdc" },
  { name: "Car service", text: "Your car is ready for pickup", time: "Yesterday", tint: "#f6e0c2" },
  { name: "Didi", text: "Call me when free", time: "Yesterday", sent: true, tint: "#d3ecef" },
  { name: "Papa", text: "Ok", time: "Yesterday", tint: "#e3e6ea" },
];

const icons = {
  status: "M12 3.500a8.500 8.500 0 0 1 8.500 8.500M19 16.800A8.500 8.500 0 1 1 8.500 4.200M12 8a4 4 0 1 0 .01 0",
  channels: "M12 9.500a2.500 2.500 0 1 0 .01 0M7.500 16.500a6.400 6.400 0 0 1 0-9M16.500 7.500a6.400 6.400 0 0 1 0 9M4.700 19.300a10.300 10.300 0 0 1 0-14.600M19.300 4.700a10.300 10.300 0 0 1 0 14.600",
  people: "M9 11a3.200 3.200 0 1 0-.01 0M3 19c0-3.300 2.700-5 6-5s6 1.700 6 5zM16 11a2.700 2.700 0 1 0-1-5.200M17 14c2.500.3 4 1.900 4 5h-3",
  settings: "M12 9a3 3 0 1 0 .01 0M10.300 3.500h3.400l.5 2.500 2 1.100 2.400-.8 1.700 2.900-1.900 1.700v2.200l1.900 1.700-1.700 2.900-2.400-.8-2 1.100-.5 2.500h-3.400l-.5-2.500-2-1.100-2.400.8-1.700-2.900 1.900-1.700v-2.200L3.700 9.200l1.700-2.900 2.400.8 2-1.100z",
  search: "M10.500 4.500a6 6 0 1 0 .01 0M15 15l5 5",
  plus: "M12 5v14M5 12h14",
  compose: "M12 4H7a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3v-5M12 8.500v7M8.500 12h7M19 3v5M16.500 5.500h5",
  smile: "M12 3.500a8.500 8.500 0 1 0 .01 0M8.200 14c.8 1.700 2.200 2.600 3.800 2.600s3-.9 3.800-2.600M9 9.800v.01M15 9.800v.01",
  video: "M5 7h8a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2M15 11l5-3v8l-5-3",
  down: "M7 10l5 5 5-5",
};

export function Icon({ name, className = "" }: { name: keyof typeof icons; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={`${styles.icon} ${className}`}>
      <path d={icons[name]} />
    </svg>
  );
}

const Dots = () => (
  <svg viewBox="0 0 24 24" className={`${styles.icon} ${styles.solid}`}>
    <path d="M12 7.500a1.700 1.700 0 1 0 0-3.400 1.700 1.700 0 0 0 0 3.400M12 13.700a1.700 1.700 0 1 0 0-3.400 1.700 1.700 0 0 0 0 3.400M12 19.900a1.700 1.700 0 1 0 0-3.400 1.700 1.700 0 0 0 0 3.400" />
  </svg>
);

const Ticks = ({ read }: { read: boolean }) => (
  <svg viewBox="0 0 18 11" className={styles.ticks} data-read={read}>
    <path d="M1 6l3.300 3.500L11 1.500M7.700 8.700l.8.800L15.500 1.500" />
  </svg>
);

/** WhatsApp's stand-in picture for people and groups without a photo. */
const Blank = ({ tint, group }: { tint: string; group?: boolean }) => (
  <span className={styles.avatar} style={{ background: tint }}>
    <svg viewBox="0 0 48 48">
      {group ? (
        <path d="M18 24a6 6 0 1 0 0-12 6 6 0 0 0 0 12M7 35c0-6 5-8.500 11-8.500S29 29 29 35zM31 24a5 5 0 1 0-1.500-9.700M32 26.800c5 .3 9 2.800 9 8.200h-8.500" />
      ) : (
        <path d="M24 24a7 7 0 1 0 0-14 7 7 0 0 0 0 14M10 39c0-7.500 6-11 14-11s14 3.500 14 11z" />
      )}
    </svg>
  </span>
);

const Vijeta = () => (
  <span className={`${styles.avatar} ${styles.brand}`}>
    <Image src="/brand/vijeta-logo-2026-white.png" alt="" fill sizes="60px" loading="eager" />
  </span>
);

type Props = { messages: Message[]; typing: boolean; children: ReactNode };

/** WhatsApp Web on a laptop. Sized in em, so it scales with the screen. `children` is the message bar. */
export function WhatsAppLaptop({ messages, typing, children }: Props) {
  const last = messages[messages.length - 1];
  return (
    <div className={styles.laptop}>
      <div className={styles.lid}>
        <div className={styles.screen}>
          <div className={styles.app}>
            <div aria-hidden="true" className={styles.rail}>
              <span className={styles.here}>
                <svg viewBox="0 0 24 24" className={`${styles.icon} ${styles.solid}`}>
                  <path d="M5.500 4h13A2.500 2.500 0 0 1 21 6.500v9a2.500 2.500 0 0 1-2.500 2.500H8l-5 3V6.500A2.500 2.500 0 0 1 5.500 4" />
                </svg>
                <i>2</i>
              </span>
              <Icon name="status" />
              <Icon name="channels" />
              <Icon name="people" />
              <span className={styles.gap} />
              <Icon name="settings" />
              <Blank tint="#dfe5e7" />
            </div>

            <div aria-hidden="true" className={styles.list}>
              <div className={styles.title}>
                <b>WhatsApp</b>
                <Icon name="compose" />
                <Dots />
              </div>
              <div className={styles.search}>
                <Icon name="search" />
                Search or start a new chat
              </div>
              <div className={styles.chips}>
                <span data-on="true">All</span>
                <span>Unread 2</span>
                <span>Favourites</span>
                <span>Groups</span>
              </div>
              <div className={styles.row} data-on="true">
                <Vijeta />
                <div className={styles.cell}>
                  <div>
                    <b>Vijeta Batteries</b>
                    <small>{last?.time ?? "11:02"}</small>
                  </div>
                  <div>
                    {typing ? (
                      <em>typing…</em>
                    ) : (
                      <p>
                        {last?.mine && <Ticks read={false} />}
                        {last?.text}
                      </p>
                    )}
                  </div>
                </div>
              </div>
              {others.map((item) => (
                <div key={item.name} className={styles.row}>
                  <Blank tint={item.tint} group={item.group} />
                  <div className={styles.cell}>
                    <div>
                      <b>{item.name}</b>
                      <small data-new={!!item.unread}>{item.time}</small>
                    </div>
                    <div>
                      <p>
                        {item.sent && <Ticks read />}
                        {item.text}
                      </p>
                      {item.unread && <i>{item.unread}</i>}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className={styles.chat}>
              <div aria-hidden="true" className={styles.head}>
                <Vijeta />
                <div className={styles.who}>
                  <b>Vijeta Batteries</b>
                  <small>{typing ? "typing…" : "Business account"}</small>
                </div>
                <span className={styles.call}>
                  <Icon name="video" />
                  <Icon name="down" />
                </span>
                <Icon name="search" />
                <Dots />
              </div>
              <div className={styles.wall}>
                <div role="img" aria-label="Example WhatsApp chat: someone asks for a home inverter battery and Vijeta replies with a 150 Ah tall battery" className={styles.talk}>
                  <span className={styles.day}>Today</span>
                  <span className={styles.notice}>This is an example chat. Type below to start your own.</span>
                  {messages.map((message, at) => (
                    <div
                      key={message.text}
                      className={styles.bubble}
                      data-mine={message.mine}
                      data-photo={message.photo}
                      data-tail={messages[at - 1]?.mine !== message.mine}
                    >
                      {message.photo && (
                        <span className={styles.photo}>
                          <Image src={tall} alt="" sizes="300px" loading="eager" />
                        </span>
                      )}
                      <span className={styles.text}>
                        {message.text}
                        <span className={styles.time}>
                          {message.time}
                          {message.mine && <Ticks read={typing || at < messages.length - 1} />}
                        </span>
                      </span>
                    </div>
                  ))}
                  {typing && (
                    <span className={`${styles.bubble} ${styles.dots}`} data-tail="true">
                      <i />
                      <i />
                      <i />
                    </span>
                  )}
                </div>
                {children}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div aria-hidden="true" className={styles.base} />
    </div>
  );
}
