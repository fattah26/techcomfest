"use client";

import { createContext, useContext, useState } from "react";
import type { TemplateId } from "@/lib/constants/onboarding";

export type ShopInfo = {
  name: string;
  description: string;
  address: string;
  phone: string;
  margin: string;
  logo?: File | null;
};

export type FirstProduct = { name: string; unit: string; price: string };

type OnboardingState = {
  template: TemplateId;
  setTemplate: (v: TemplateId) => void;
  shop: ShopInfo;
  setShop: (v: ShopInfo) => void;
  product: FirstProduct | null;
  setProduct: (v: FirstProduct | null) => void;
};

const Ctx = createContext<OnboardingState | null>(null);

export function OnboardingProvider({ children }: { children: React.ReactNode }) {
  const [template, setTemplate] = useState<TemplateId>("kuliner");
  const [shop, setShop] = useState<ShopInfo>({
    name: "",
    description: "",
    address: "",
    phone: "",
    margin: "30",
    logo: null,
  });
  const [product, setProduct] = useState<FirstProduct | null>(null);

  return (
    <Ctx.Provider value={{ template, setTemplate, shop, setShop, product, setProduct }}>
      {children}
    </Ctx.Provider>
  );
}

export function useOnboarding() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useOnboarding harus dipakai di dalam OnboardingProvider");
  return ctx;
}