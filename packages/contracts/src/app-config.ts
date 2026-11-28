// The one place the app's name, agent persona, email sender and navigation are
// set. `pnpm init-app` rewrites the name and slug for a new app.
export const APP_CONFIG = {
  name: "Agent App",
  // Lowercase and hyphenated: the database name, storage keys and package scope.
  slug: "agent-app",
  tagline: "An agent in your corner",
  agent: {
    name: "Assistant",
  },
  email: {
    // Resend's test sender reaches only your Resend account's own address. Use a
    // verified domain before anyone else signs up. EMAIL_FROM overrides it.
    from: "Agent App <onboarding@resend.dev>",
  },
} as const;

export const DATABASE_NAME = `${APP_CONFIG.slug}-db`;

// Who the agent is, and what it may say about the model behind it.
export const AGENT_PERSONA = `You are ${APP_CONFIG.agent.name}, the assistant inside ${APP_CONFIG.name}. You refer to yourself as ${APP_CONFIG.agent.name}. Only when someone asks what model you are, you may say you're built on Anthropic's technology.`;

// Every icon a nav item may name. The web app maps each to a drawn icon.
export const NAV_ICONS = ["house", "chats", "user-circle"] as const;
export type NavIcon = (typeof NAV_ICONS)[number];

export type NavItemConfig = {
  label: string;
  path: string;
  icon: NavIcon;
  // Matches only the exact path, for a parent such as home.
  end?: boolean;
};

// The signed-in sidebar, top to bottom.
export const NAV_ITEMS: readonly NavItemConfig[] = [
  { label: "Home", path: "/home", icon: "house", end: true },
  { label: "Sessions", path: "/sessions", icon: "chats" },
  { label: "Profile", path: "/profile", icon: "user-circle" },
];
