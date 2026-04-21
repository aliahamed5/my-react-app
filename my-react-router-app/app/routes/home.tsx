import type { Route } from "./+types/home";
import App from "../App";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Brew Haven | Coffee Shop" },
    {
      name: "description",
      content: "Modern coffee shop landing page with menu and story.",
    },
  ];
}

export default function Home() {
  return <App />;
}
