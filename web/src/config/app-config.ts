import { t } from "@/i18n";

import packageJson from "../../package.json";

const currentYear = new Date().getFullYear();

export const APP_CONFIG = {
  name: "PHOENIX AI",
  version: packageJson.version,
  copyright: `© ${currentYear}, PHOENIX AI (fork of ARTEX).`,
  meta: {
    title: t("PHOENIX AI — Automated Penetration Tester"),
    description: t("Rise. Scan. Prove. Fix. Console for the LLM-driven autonomous penetration testing system"),
  },
};
