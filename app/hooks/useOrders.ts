"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import api from "../lib/api";

export const useCreateOrder = () => {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: (totalAmount: number) => api.post("/orders", { totalAmount }),

    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });

      router.push("/orders");
    },
  });
};
