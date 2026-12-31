import Image from "next/image";
import tall from "../../../public/home/range/tall-150.webp";
import styles from "./WhatsAppLaptop.module.css";

export type Message = { mine: boolean; text: string; time: string; photo?: boolean };

const others = [
  { name: "Mummy", text: "Light gayi kya?", time: "10:58", tint: "#e7a3b8" },
  { name: "Flat 302 group", text: "Power cut till 2 today", time: "10:41", tint: "#8fb8e8" },
  { name: "Rahul", text: "Ok done", time: "09:15", tint: "#b9a5e2" },
  { name: "Car service", text: "Your car is ready", time: "Yesterday", tint: "#9ccdb4" },
  { name: "Office", text: "Meeting moved to 4", time: "Yesterday", tint: "#e6bd8a" },
];

const icons = {
  chats: "M4 4h16v12H8l-4 4z",
  status: "M12 3a9 9 0 1 0 9 9M12 8a4 4 0 1 0 4 4",
  calls: "M6 3l3 5-2 2c1 3 4 6 7 7l2-2 5 3c-1 3-3 4-5 3C9 20 4 14 3 8c0-3 1-4 3-5z",
  gear: "M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.2 2.2M16.2 16.2l2.2 2.2M5.6 18.4l2.2-2.2M16.2 7.8l2.2-2.2",
  search: "M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13M15.5 15.5L21 21",
  menu: "M12 5v.01M12 12v.01M12 19v.01",
  plus: "M12 4v16M4 12h16",
  smile: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M8 14c1 2 2.500 3 4 3s3-1 4-3M9 9.500v.01M15 9.500v.01",
  mic: "M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3M5.500 11a6.500 6.500 0 0 0 13 0M12 17.500V21",
  video: "M3 6h12v12H3zM15 10l6-3v10l-6-3",
};

function Icon({ name }: { name: keyof typeof icons }) {
  return (
    <svg viewBox="0 0 24 24" className={styles.icon}>
      <path d={icons[name]} />
    </svg>
  );
}

function Ticks() {
  return (
    <svg viewBox="0 0 18 11" className={styles.ticks}>
      <path d="M1 6l3.500 3.500L11 1.500M7.500 8.500l1 1L15.500 1.500" />
    </svg>
  );
}

function Avatar() {
  return (
    <span className={`${styles.avatar} ${styles.brand}`}>
      <Image src="/brand/vijeta-logo-2026-white.png" alt="" fill sizes="60px" />
    </span>
  );
}

/** WhatsApp on a laptop, drawn in code. Everything is sized in em, so it scales with the screen. */
export function WhatsAppLaptop({ messages, typing }: { messages: Message[]; typing: boolean }) {
  const last = messages[messages.length - 1];
  return (
    <div role="img" aria-label="An example WhatsApp chat with Vijeta on a laptop, about a home inverter battery" className={styles.laptop}>
      <div className={styles.lid}>
        <div className={styles.screen}>
          <div className={styles.app}>
            <div className={styles.rail}>
              <Icon name="chats" />
              <Icon name="status" />
              <Icon name="calls" />
              <Icon name="gear" />
            </div>
            <div className={styles.list}>
              <p className={styles.title}>WhatsApp</p>
              <p className={styles.search}>
                <Icon name="search" /> Search or start a new chat
              </p>
              <p className={styles.chips}>
                <span data-on="true">All</span>
                <span>Unread</span>
                <span>Favourites</span>
                <span>Groups</span>
              </p>
              <div className={styles.row} data-on="true">
                <Avatar />
                <span className={styles.words}>
                  <span className={styles.name}>
                    <b>Vijeta Batteries</b>
                    <small>{last.time}</small>
                  </span>
                  <span className={styles.peek}>{typing ? <em>typing…</em> : last.text}</span>
                </span>
              </div>
              {others.map((item) => (
                <div key={item.name} className={styles.row}>
                  <span className={styles.avatar} style={{ background: item.tint }}>
                    {item.name[0]}
                  </span>
                  <span className={styles.words}>
                    <span className={styles.name}>
                      <b>{item.name}</b>
                      <small>{item.time}</small>
                    </span>
                    <span className={styles.peek}>{item.text}</span>
                  </span>
                </div>
              ))}
            </div>
            <div className={styles.chat}>
              <div className={styles.head}>
                <Avatar />
                <span className={styles.who}>
                  <b>Vijeta Batteries</b>
                  <small>{typing ? "typing…" : "Business account"}</small>
                </span>
                <Icon name="video" />
                <Icon name="search" />
                <Icon name="menu" />
              </div>
              <div className={styles.wall}>
                <span className={styles.day}>Today</span>
                {messages.map((message) => (
                  <div key={message.text} className={styles.bubble} data-mine={message.mine} data-photo={message.photo}>
                    {message.photo && (
                      <span className={styles.photo}>
                        <Image src={tall} alt="" sizes="260px" />
                      </span>
                    )}
                    <span className={styles.text}>
                      {message.text}
                      <span className={styles.time}>
                        {message.time}
                        {message.mine && <Ticks />}
                      </span>
                    </span>
                  </div>
                ))}
              </div>
              <div className={styles.compose}>
                <Icon name="plus" />
                <Icon name="smile" />
                <span>Type a message</span>
                <Icon name="mic" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className={styles.base} />
    </div>
  );
}
