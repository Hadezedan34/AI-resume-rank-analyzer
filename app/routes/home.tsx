import type { Route } from "./+types/home";
import { Welcome } from "../welcome/welcome";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Resumis" },
    { name: "description", content: "FeedBack for your resume" },
  ];
}

export default function Home() {
  return <main>

    
  </main>;
}
