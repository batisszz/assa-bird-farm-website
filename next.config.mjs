/** @type {import('next').NextConfig} */
export default {
  output: "export",          // situs statis murni: HTML/CSS/JS jadi, tanpa server dan tanpa database
  poweredByHeader: false,
  images: { unoptimized: true },
};
