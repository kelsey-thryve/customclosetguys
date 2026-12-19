/** The website's pages are plain HTML in public/; the closet designer is the Next.js app at /designer. */
const PAGES = ["design", "contact", "accessories"];

const nextConfig = {
  // Clean addresses: /contact serves public/contact.html, and so on.
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", destination: "/index.html" },
        ...PAGES.map((p) => ({ source: `/${p}`, destination: `/${p}.html` })),
      ],
    };
  },
  async redirects() {
    // Old page addresses (and the current site's /gallery/ and /getting-started/) go to home page sections.
    const to = { work: ["/gallery.html", "/gallery", "/our-work"], process: ["/getting-started.html", "/getting-started"], services: ["/what-we-build.html", "/what-we-build"] };
    const sections = Object.entries(to).flatMap(([id, paths]) => paths.map((source) => ({ source, destination: `/#${id}`, permanent: false })));
    // Anyone using the old .html addresses is sent to the clean one.
    const clean = [
      { source: "/index.html", destination: "/", permanent: true },
      ...PAGES.map((p) => ({ source: `/${p}.html`, destination: `/${p}`, permanent: true })),
    ];
    return [...clean, ...sections];
  },
};
export default nextConfig;
