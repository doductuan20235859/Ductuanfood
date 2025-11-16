// custom.d.ts or declarations.d.ts

declare module "*.css" {
  // This tells TypeScript that anything imported from a path ending in .css
  // should be treated as a simple module without needing specific types.
  // This is often sufficient for side-effect imports like global styles.
}

declare module "*.module.css" {
  // Add this if you are using CSS Modules (e.g., in Next.js components)
  const classes: { [key: string]: string };
  export default classes;
}

// You might also need these for images or other assets:
declare module "*.png";
declare module "*.jpg";
declare module "*.jpeg";
declare module "*.svg";
