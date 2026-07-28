const { execSync } = require("node:child_process")

// Mirrors the main MAINS repo's own build-number versioning (its
// next.config.mjs): git's commit count only ever increases and needs zero
// manual bumping, unlike a hardcoded version string nobody remembers to
// update. Falls back to "0" if git isn't available (e.g. a deploy
// environment without the .git history) rather than failing the build.
function getBuildNumber() {
  try {
    return execSync("git rev-list --count HEAD").toString().trim()
  } catch {
    return "0"
  }
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    NEXT_PUBLIC_APP_VERSION: `1.${getBuildNumber()}.0`,
  },
}
module.exports = nextConfig
