import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
    route("/login", "routes/Auth/Login/Login.tsx"),

    route("/home", "routes/Home/Home.tsx")
] satisfies RouteConfig;
