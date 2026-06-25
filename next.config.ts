import type { NextConfig } from "next"

const repositoryName =
  process.env.GITHUB_REPOSITORY?.split("/")[1] ?? "signalhive-rewards"

const isGitHubPages = process.env.GITHUB_ACTIONS === "true"

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: isGitHubPages ? `/${repositoryName}` : "",
  assetPrefix: isGitHubPages ? `/${repositoryName}/` : undefined,
  images: {
    unoptimized: true,
  },
}

export default nextConfig
