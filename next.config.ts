import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The old multi-page site is now one page. Send old links to the matching section.
  async redirects() {
    const to = (source: string, hash: string) => ({ source, destination: `/#${hash}`, permanent: true });
    return [
      to("/career", "career"),
      to("/works", "output"),
      to("/writing", "output"),
      to("/reading", "books"),
      to("/interests", "hobby"),
      to("/contact", "links"),
      to("/now", "career"),
      to("/about", "career"),
      to("/values", "career"),
    ];
  },
};

export default nextConfig;
