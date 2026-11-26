"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Producto } from "@/lib/types";

const SLIDE_INTERVAL_MS = 3000;

export default function ProductoCard({ producto }: { producto: Producto }) {
  const images = useMemo(() => {
    const estiloUrls = Object.values(producto.imagenes_estilos ?? {});
    if (estiloUrls.length > 0) return estiloUrls;
    return producto.imagen ? [producto.imagen] : [];
  }, [producto.imagenes_estilos, producto.imagen]);

  const [idx, setIdx] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;
    const timer = setInterval(() => {
      setIdx((i) => (i + 1) % images.length);
    }, SLIDE_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <Link
      href={`/producto/${producto.id}`}
      className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gris-borde active:scale-95 transition-transform"
    >
      {/* Imagen con cycling */}
      <div className="relative w-full aspect-square bg-crema-alt overflow-hidden">
        {images.length > 0 ? (
          images.map((src, i) => (
            <Image
              key={src}
              src={src}
              alt={producto.nombre}
              fill
              className={`object-cover transition-opacity duration-700 ${i === idx ? "opacity-100" : "opacity-0"}`}
              sizes="(max-width: 640px) 50vw, 33vw"
            />
          ))
        ) : (
          <div className="w-full h-full flex items-center justify-center text-4xl">🍰</div>
        )}

        {!producto.is_available && (
          <div className="absolute inset-0 bg-white/70 flex items-center justify-center">
            <span className="text-xs font-semibold text-gray-400 bg-white px-2 py-1 rounded-full border border-gris-borde">
              No disponible
            </span>
          </div>
        )}

        {producto.is_featured && (
          <div className="absolute top-2 left-2 bg-rosa text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
            ✨ Destacado
          </div>
        )}

        {/* Dots indicadores (solo si hay más de una imagen) */}
        {images.length > 1 && (
          <div className="absolute bottom-1.5 left-0 right-0 flex justify-center gap-1">
            {images.map((_, i) => (
              <span
                key={i}
                className={`block w-1.5 h-1.5 rounded-full transition-colors duration-300 ${i === idx ? "bg-white" : "bg-white/40"}`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-3 pb-4">
        <p className="font-display font-bold text-cafe text-sm leading-tight line-clamp-2">
          {producto.nombre}
        </p>
        <p className="text-rosa font-bold mt-1 text-sm">
          {producto.tiene_variantes
            ? <span className="text-xs text-gray-400 font-normal">Desde ${parseFloat(producto.precio).toFixed(2)}</span>
            : `$${parseFloat(producto.precio).toFixed(2)}`
          }
        </p>
      </div>
    </Link>
  );
}
