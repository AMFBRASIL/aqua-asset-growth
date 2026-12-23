import type { NextConfig } from "next";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  // App único Next na raiz do repositório
  outputFileTracingRoot: path.join(__dirname),
  serverExternalPackages: ["@electric-sql/pglite"],
};

export default nextConfig;
