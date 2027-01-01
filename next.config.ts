import type { NextConfig } from "next";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  // App único Next na raiz do repositório
  outputFileTracingRoot: path.join(__dirname),
  serverExternalPackages: ["@electric-sql/pglite", "mysql2", "pdfkit"],
  // Fonte padrão e imagem do cabeçalho usadas na geração do PDF do check-in
  outputFileTracingIncludes: {
    "/api/checkin-relatorio/pdf": [
      "./node_modules/pdfkit/js/data/**",
      "./node_modules/pdfkit/js/standard-fonts/**",
      "./public/assets/resort-pool.jpg",
    ],
  },
};

export default nextConfig;
