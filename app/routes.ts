import { index, route, type RouteConfig } from "@react-router/dev/routes";

export default [
  index("routes/home/page.tsx"),
  route("articles", "routes/articles/page.tsx"),
  route("articles/:id", "routes/post/page.tsx"),
  route("projects", "routes/projects/page.tsx"),
  route("others", "routes/others/page.tsx"),
] satisfies RouteConfig;