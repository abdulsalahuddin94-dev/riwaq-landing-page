import { createFileRoute } from "@tanstack/react-router";

import { COPY } from "@/components/site/copy";
import { Landing } from "@/components/site/landing";

const t = COPY.en;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: t.meta.title },
      { name: "description", content: t.meta.description },
      { property: "og:title", content: t.meta.title },
      { property: "og:description", content: t.meta.description },
      { property: "og:locale", content: "en" },
      { property: "og:image", content: "/screens/dashboard-live-board.webp" },
      { name: "twitter:image", content: "/screens/dashboard-live-board.webp" },
    ],
    links: [{ rel: "alternate", hrefLang: "ar", href: "/ar" }],
  }),
  component: () => <Landing lang="en" />,
});
