import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Redireciona permanentemente (301/308) o domínio antigo para o novo, mantendo o caminho.
  // Assim o Google transfere a relevância do espindolastudio.vercel.app para o espindolastudio.com.br.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "espindolastudio.vercel.app" }],
        destination: "https://espindolastudio.com.br/:path*",
        permanent: true,
      },
      // A página da bio mudou de /links para /bio
      {
        source: "/links",
        destination: "/bio",
        permanent: true,
      },
      // Link curto da bio do Instagram para a LP de tráfego (mantém os parâmetros UTM)
      {
        source: "/gestao-de-trafego",
        destination: "/trafego-pago",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
