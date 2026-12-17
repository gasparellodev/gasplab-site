import { unstable_getResponseFromNextConfig } from "next/experimental/testing/server";
import { describe, expect, it } from "vitest";
import nextConfig from "../next.config";

const request = (path: string) =>
  unstable_getResponseFromNextConfig({ url: "https://gasplab.site" + path, nextConfig });

describe("Acesso ao Hub comercial", () => {
  it.each(["/login", "/login?redirect=%2Foperacao%2Fcrm", "/operacao", "/operacao/crm?etapa=novo"])(
    "encaminha %s ao Hub mantendo caminho e consulta",
    async (path) => {
      const response = await request(path);
      expect(response.status).toBe(307);
      expect(response.headers.get("location")).toBe("https://gasplab-hub.vercel.app" + path);
    },
  );

  it.each(["/", "/diagnostico", "/api/operacao/leads", "/auth/callback"])(
    "não redireciona %s ao Hub",
    async (path) => {
      expect((await request(path)).headers.get("location")).toBeNull();
    },
  );
});
