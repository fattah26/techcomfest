"use client"

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import Button from "@/components/ui/Button";
import { logoutAction } from "@/app/(auth)/actions";

export default function LogoutButton() {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleLogout = async () => {
    setIsLoading(true);
    try {
      await logoutAction();
      router.push("/login");
      router.refresh();
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Button
      type="button"
      loading={isLoading}
      onClick={handleLogout}
      className="inline-flex items-center gap-2 bg-danger text-white hover:opacity-90"
    >
      <LogOut className="size-4" />
      Keluar
    </Button>
  );
}