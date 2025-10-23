import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  route('/', "routes/personal-data-form.tsx"),
  route('address-and-work', "routes/address-and-work-form.tsx"),
  route('loan-settings', "routes/loan-settings-form.tsx")
] satisfies RouteConfig;
