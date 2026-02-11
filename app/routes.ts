import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
    index("routes/home.tsx"),
    route("/v2", "routes/homeV2.tsx"),
] satisfies RouteConfig;
