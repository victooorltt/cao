import { clsx } from "clsx"
import { twMerge } from "tailwind-merge"

// Esta función sirve para mezclar clases de Tailwind sin conflictos
export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

// Esta es la función que te daba error en Layout.jsx
export const createPageUrl = (path) => {
  if (!path) return "/";
  return path.startsWith("/") ? path : `/${path}`;
};