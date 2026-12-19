import { clsx } from "clsx";
import { twMerge } from "tailwind-merge"

export const publicAsset = (path) => `${process.env.PUBLIC_URL}${path}`;

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
