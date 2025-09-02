"use client";
import { createContext, useContext, useEffect, useMemo } from "react";
import { usePathname } from "next/navigation";

type Brand = "handy" | "secure";

const BrandContext = createContext<Brand>("handy");

export function useBrand() {
  return useContext(BrandContext);
}

export default function BrandProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const brand: Brand = useMemo(() => (pathname?.startsWith("/secureflows") ? "secure" : "handy"), [pathname]);

  useEffect(() => {
    document.body.dataset.brand = brand;
  }, [brand]);

  return <BrandContext.Provider value={brand}>{children}</BrandContext.Provider>;
}

