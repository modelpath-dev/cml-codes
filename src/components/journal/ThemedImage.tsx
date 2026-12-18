import Image, { type ImageProps } from "next/image";

// Real light/dark captures where available; BitWiser's dark-only captures have
// a documented light-palette adaptation. Photography/physics frames are untouched.
const variants: Record<string, { light: string; dark: string; adapted?: boolean }> = {
  "/work/distill-demo.png": { light: "/work/distill-demo-light.png", dark: "/work/distill-demo.png" },
  "/work/shieldprompt-demo.png": { light: "/work/shieldprompt-demo-light.png", dark: "/work/shieldprompt-demo.png" },
  "/work/facematch-source.png": { light: "/work/facematch-source.png", dark: "/work/facematch-source-dark.png" },
  "/work/distill-repository.png": { light: "/work/distill-repository.png", dark: "/work/distill-repository-dark.png" },
  "/work/shieldprompt-repository.png": { light: "/work/shieldprompt-repository.png", dark: "/work/shieldprompt-repository-dark.png" },
  ...Object.fromEntries([1, 2, 3].map((n) => [`/work/bitwiser-${n}.png`, {
    light: `/work/bitwiser-${n}-light.png`, dark: `/work/bitwiser-${n}.png`, adapted: true,
  }])),
};

export default function ThemedImage({ src, alt, ...props }: Omit<ImageProps, "src"> & { src: string }) {
  const pair = variants[src];
  if (!pair) return <Image src={src} alt={alt} {...props} />;
  return <span className="themed-image">
    <Image {...props} src={pair.light} alt={pair.adapted ? `${alt} (light palette adaptation)` : alt} className="image-light" />
    <Image {...props} src={pair.dark} alt={alt} className="image-dark" />
  </span>;
}
