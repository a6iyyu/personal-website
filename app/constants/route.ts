const SocialMedia: Record<string, string> = {
  EMAIL: "mailto:abiyyuairlangga24@gmail.com",
  GITHUB: "https://github.com/a6iyyu",
  INSTAGRAM: "https://www.instagram.com/a6iyyu/",
  LINKEDIN: "https://www.linkedin.com/in/rafiabiyyuairlangga/",
} as const;

export const Routes: Record<string, string> = {
  ...SocialMedia,
  ARTICLES: "/articles",
  HOME: "/",
  OTHERS: "/others",
  POST: "/articles/:id",
  PROJECTS: "/projects",
} as const;