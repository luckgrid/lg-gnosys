import type { Env } from '@utils/app/types';

/**
 * ============================================================================
 * APP UTILS AND TYPES FOR BASE ASSETS
 * ----------------------------------------------------------------------------
 * This section defines types and utility functions for handling base assets
 * within the application. It provides type-safe helpers for generating single
 * or multiple base assets, supporting size variants and additional metadata.
 * ============================================================================
 */

// Base asset type
export type Asset = {
  url: string | URL;
  type?: string;
  sizes?: string;
};

/**
 * Get a single asset with optional size inserted into filename
 *
 * @param url - The base asset URL
 * @param size - Optional size (e.g., "192x192") - if provided, inserted into filename
 * @param overrides - Optional additional asset properties to override defaults
 * @returns Asset object with size-specific URL if size provided
 *
 * @example
 * ```tsx
 * getAsset("/assets/icons/app-manifest.png", "192x192", { type: "image/png" });
 * // Returns:
 * // { url: "/assets/icons/app-manifest-192x192.png", sizes: "192x192", type: "image/png" }
 * ```
 */
export function getAsset(
  url: Asset['url'],
  sizes: Asset['sizes'] = '',
  overrides?: Partial<Asset>
): Asset {
  // Convert url prop to a string, if it's not already one
  const stringUrl = url instanceof URL ? url.toString() : url;
  // Insert size into filename before the file extension if size provided
  const assetUrl = sizes
    ? (() => {
        const lastDotIndex = stringUrl.lastIndexOf('.');
        // If no dot found, insert size before the file extension
        return lastDotIndex === -1
          ? `${stringUrl}-${sizes}`
          : `${stringUrl.substring(0, lastDotIndex)}-${sizes}${stringUrl.substring(lastDotIndex)}`;
      })()
    : url;

  return {
    url: assetUrl,
    ...(sizes && { sizes }),
    ...overrides,
  };
}

/**
 * Get multiple assets from a base URL and sizes string
 *
 * @param url - The base asset URL
 * @param sizes - Optional comma-separated sizes (e.g., "192x192,512x512")
 * @param overrides - Optional additional asset properties to override defaults
 * @returns Array of asset objects
 *
 * @example
 * ```tsx
 * getAssets("/assets/icons/app-manifest.png", "192x192,512x512", { type: "image/png" });
 * // Returns:
 * // [
 * //   { url: "/assets/icons/app-manifest-192x192.png", sizes: "192x192", type: "image/png" },
 * //   { url: "/assets/icons/app-manifest-512x512.png", sizes: "512x512", type: "image/png" }
 * // ]
 * ```
 */
export function getAssets(
  url: Asset['url'],
  sizes: Asset['sizes'] = '',
  overrides?: Partial<Asset>
): Asset[] {
  // If no sizes provided, return single asset without size modifications
  if (!sizes) {
    return [getAsset(url, sizes, overrides)];
  }

  // Split sizes and return a list of assets with size modifications
  const assetSizes = sizes.split(',').map((size) => size.trim());

  return assetSizes.map((size) => getAsset(url, size, overrides));
}

/**
 * ============================================================================
 * APP UTILS AND TYPES FOR PUBLIC ICON ASSETS
 * ----------------------------------------------------------------------------
 * This section defines types and utility functions for handling icon assets
 * within the application. It provides type-safe helpers for generating single
 * or multiple icon objects, supporting size variants and additional metadata.
 * ============================================================================
 */

// Icon asset type
export type Icon = Asset & {
  rel?: string;
  media?: string;
  fetchPriority?: 'high' | 'low' | 'auto';
};

/**
 * Get a single icon object with optional size inserted into filename
 *
 * @param url - The base icon URL
 * @param size - Optional size (e.g., "192x192")
 * @param overrides - Optional additional icon properties to override defaults
 * @returns Icon object with size-specific URL if size provided
 */
export function getIcon(
  asset: Pick<Asset, 'url' | 'sizes'>,
  overrides?: Partial<Icon>
): Icon {
  return getAsset(asset.url, asset.sizes, overrides) as Icon;
}

/**
 * Get multiple icons from a base URL and sizes string
 *
 * @param url - The base icon URL
 * @param sizes - Optional comma-separated sizes (e.g., "192x192,512x512")
 * @param overrides - Optional additional icon properties to override defaults
 * @returns Array of icon objects
 */
export function getIcons(
  asset: Pick<Asset, 'url' | 'sizes'>,
  overrides?: Partial<Icon>
): Icon[] {
  return getAssets(asset.url, asset.sizes, overrides) as Icon[];
}

/**
 * Get apple touch icons with env and default overrides
 *
 * @param env - Environment configuration
 * @returns Array of apple touch icon objects
 */
export function getAppleTouchIcons(env: Env): Icon[] {
  return getIcons(
    {
      url: env.APP_APPLE_ICON,
    },
    {
      rel: 'apple-touch-icon',
      sizes: '180x180',
    }
  );
}

/**
 * Get favicons with env and default overrides
 *
 * @param env - Environment configuration
 * @returns Array of favicon objects
 */
export function getFavicons(env: Env): Icon[] {
  return getIcons(
    {
      url: env.APP_FAVICON,
    },
    {
      type: 'image/svg+xml',
      sizes: 'any',
    }
  );
}

/**
 * Get manifest icons with env and default overrides
 *
 * @param env - Environment configuration
 * @returns Array of manifest icon objects
 */
export function getManifestIcons(env: Env): Icon[] {
  return getIcons(
    { url: env.APP_MANIFEST_ICON, sizes: env.APP_MANIFEST_ICON_SIZES },
    {
      type: 'image/png',
    }
  );
}

/**
 * Get metadata icons with env and default overrides
 *
 * @param env - Environment configuration
 * @returns Array of metadata icon objects (combines favicons and apple touch icons)
 */
export function getMetadataIcons(env: Env): Icon[] {
  return [...getAppleTouchIcons(env), ...getFavicons(env)];
}

/**
 * ============================================================================
 * APP UTILS AND TYPES FOR PUBLIC IMAGE ASSETS
 * ----------------------------------------------------------------------------
 * This section defines types and utility functions for handling image assets
 * within the application. It provides type-safe helpers for generating single
 * or multiple image objects, supporting size variants and additional metadata.
 * ============================================================================
 */

// Image asset type
export type Image = Asset & {
  alt?: string;
  width?: number | string;
  height?: number | string;
};

/**
 * Get a single image object with optional size inserted into filename
 *
 * @param url - The base image URL
 * @param size - Optional size (e.g., "1200x675")
 * @param overrides - Optional additional image properties to override defaults
 * @returns Image object with size-specific URL if size provided
 */
export function getImage(
  asset: Pick<Asset, 'url' | 'sizes'>,
  overrides?: Partial<Image>
): Image {
  return getAsset(asset.url, asset.sizes, overrides) as Image;
}

/**
 * Get multiple images from a base URL and sizes string
 *
 * @param url - The base image URL
 * @param sizes - Optional comma-separated sizes (e.g., "1200x675,800x450")
 * @param overrides - Optional additional image properties to override defaults
 * @returns Array of image objects
 */
export function getImages(
  asset: Pick<Asset, 'url' | 'sizes'>,
  overrides?: Partial<Image>
): Image[] {
  return getAssets(asset.url, asset.sizes, overrides) as Image[];
}

/**
 * Get banner images with env and default overrides
 *
 * @param env - Environment configuration
 * @returns Array of metadata image objects
 */
export function getBanners(env: Env): Image[] {
  return getImages(
    {
      url: env.APP_IMAGE,
    },
    {
      width: 1200,
      height: 675,
    }
  );
}

/**
 * Get logo images with env and default overrides
 *
 * @param env - Environment configuration
 * @returns Array of logo image objects
 */
export function getLogos(env: Env): Image[] {
  return getImages(
    {
      url: env.APP_LOGO,
    },
    {
      width: 512,
      height: 512,
    }
  );
}
