/** Which colours the site wears. Set per build in next.config.ts. */
export const theme: "dark" | "light" = process.env.NEXT_PUBLIC_THEME === "light" ? "light" : "dark";
