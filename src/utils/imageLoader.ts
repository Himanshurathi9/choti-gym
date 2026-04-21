// Vite Glob import system for dynamic folder reading
// This detects images in the public folders automatically

/// <reference types="vite/client" />

export const getHeroImages = (): string[] => {
  const modules = import.meta.glob('/public/images/hero/*.{jpg,jpeg,png,webp,avif}', { eager: true });
  return Object.keys(modules).map(path => path.replace('/public', ''));
};

export const getGalleryImages = (): string[] => {
  const modules = import.meta.glob('/public/images/gallery/*.{jpg,jpeg,png,webp,avif}', { eager: true });
  return Object.keys(modules).map(path => path.replace('/public', ''));
};

export const getEquipmentImages = (): string[] => {
  const modules = import.meta.glob('/public/images/equipment/*.{jpg,jpeg,png,webp,avif}', { eager: true });
  return Object.keys(modules).map(path => path.replace('/public', ''));
};

export const getTransformationImages = (): string[] => {
  const modules = import.meta.glob('/public/images/transformations/*.{jpg,jpeg,png,webp,avif}', { eager: true });
  return Object.keys(modules).map(path => path.replace('/public', ''));
};
