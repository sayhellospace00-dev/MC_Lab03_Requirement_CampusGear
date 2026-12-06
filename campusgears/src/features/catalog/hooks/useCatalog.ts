import { useCallback, useEffect, useState } from "react";
import type { Equipment } from "@/types/equipment";
import { fetchMenu } from "../services/catalogService";
 
export function useCatalog() {
  const [equipments, setEquipments] = useState<Equipment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);
 
  useEffect(() => {
    let isActive = true; // cờ: component còn trên màn hình hay không
 
    async function load() {
      try {
        const data = await fetchMenu();
        if (isActive) setEquipments(data);
      } catch (e: unknown) {
        if (isActive) setError(e instanceof Error ? e.message : "Lỗi lạ");
      } finally {
        if (isActive) setIsLoading(false);
      }
    }
 
    load();
 
    return () => {
      isActive = false; // cleanup: bỏ qua kết quả về trễ
    };
  }, [attempt]);
 
  const retry = useCallback(() => {
    setError(null);
    setIsLoading(true);
    setAttempt((current) => current + 1); // đổi dependency -> effect chạy lại
  }, []);
 
  return { equipments, isLoading, error, retry };
}