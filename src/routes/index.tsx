import { createFileRoute } from "@tanstack/react-router";

import { Landing } from "@/components/site/landing";

const TITLE = "Riwaq · Hotel operations under your hotel's name";
const DESCRIPTION =
  "Riwaq runs housekeeping, guest requests and the front desk board for Gulf hotels and resorts: a live 3D dashboard, a housekeeper phone app, an in-room guest page and AI that assigns and inspects rooms. White label.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:image", content: "/screens/dashboard-live-board.webp" },
      { name: "twitter:image", content: "/screens/dashboard-live-board.webp" },
    ],
  }),
  component: Landing,
});
