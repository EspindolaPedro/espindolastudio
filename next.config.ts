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
    ];
  },
};

export default nextConfig;
