/// <reference types="vite/client" />

declare const __APP_BUILD_ID__: string;

declare module '*.vert?raw' {
  const content: string;
  export default content;
}

declare module '*.frag?raw' {
  const content: string;
  export default content;
}
