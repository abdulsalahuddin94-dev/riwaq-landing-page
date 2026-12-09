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
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "alternate", hrefLang: "ar", href: "/ar" }],
  }),
  component: () => <Landing lang="en" />,
});
