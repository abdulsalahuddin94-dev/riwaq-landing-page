import { createFileRoute } from "@tanstack/react-router";

import { COPY } from "@/components/site/copy";
import { Landing } from "@/components/site/landing";

const t = COPY.ar;

export const Route = createFileRoute("/ar")({
  head: () => ({
    meta: [
      { title: t.meta.title },
      { name: "description", content: t.meta.description },
      { property: "og:title", content: t.meta.title },
      { property: "og:description", content: t.meta.description },
      { property: "og:locale", content: "ar" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "alternate", hrefLang: "en", href: "/" }],
  }),
  component: () => <Landing lang="ar" />,
});
