/// <reference types="vite/client" />

declare module "*.asset.json" {
  const asset: { readonly url: string };
  export default asset;
}
