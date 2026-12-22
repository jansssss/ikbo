// 정적 사이트로 내보내 GitHub Pages에 올립니다.
// NEXT_PUBLIC_BASE_PATH: github.io/ikbo 같은 하위 주소로 열 때만 '/ikbo'가 들어가고,
// ikbo.co.kr 도메인을 연결하면 빈 값이 됩니다. (배포 워크플로가 자동으로 정함)
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
  poweredByHeader: false,
};

export default nextConfig;
