import Image from "next/image";
import { Package } from "lucide-react";

interface ProductImageProps {
  src?: string | null;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
  fill?: boolean;
}

export function ProductImage({
  src,
  alt,
  className = "",
  width,
  height,
  fill = false,
}: ProductImageProps) {
  if (!src) {
    // Show placeholder with package icon
    return (
      <div className={`bg-muted flex items-center justify-center ${className}`}>
        <Package className="h-1/3 w-1/3 text-muted-foreground" />
      </div>
    );
  }

  if (fill) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        className={`object-cover ${className}`}
        onError={() => {
          // Handle broken images by showing placeholder
          const img = document.querySelector(`[alt="${alt}"]`) as HTMLElement;
          if (img && img.parentElement) {
            img.parentElement.innerHTML = `
              <div class="bg-muted flex items-center justify-center h-full w-full">
                <svg class="h-1/3 w-1/3 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2 2v-5m16 0H4" />
                </svg>
              </div>
            `;
          }
        }}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={`object-cover ${className}`}
      onError={() => {
        // Handle broken images by showing placeholder
        const img = document.querySelector(`[alt="${alt}"]`) as HTMLElement;
        if (img && img.parentElement) {
          img.parentElement.innerHTML = `
            <div class="bg-muted flex items-center justify-center" style="width: ${width}px; height: ${height}px;">
              <svg class="h-1/3 w-1/3 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2 2v-5m16 0H4" />
              </svg>
            </div>
          `;
        }
      }}
    />
  );
}
