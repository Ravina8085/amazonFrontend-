import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import * as cartApi from "../services/cart.service";

export const useCart = () => {
  const qc = useQueryClient();

  const token =
    typeof window !== "undefined"
      ? localStorage.getItem("token")
      : null;

  const cartQuery = useQuery({
    queryKey: ["cart"],
    queryFn: cartApi.getCart,
    enabled: !!token,       
    retry: false,            
  });

  const add = useMutation({
  mutationFn: cartApi.addToCart,
  onSuccess: () => {
    qc.invalidateQueries({ queryKey: ["cart"] });
  },
  onError: (err: any) => {
    console.log("FULL ERROR:", err);
    console.log("MESSAGE:", err?.message);
    console.log("STATUS:", err?.response?.status);
    console.log("DATA:", err?.response?.data);
  },
});


  const remove = useMutation({
    mutationFn: cartApi.removeFromCart,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["cart"] });
    },
    onError: (err: any) => {
      console.error(
        "Remove from cart failed:",
        err?.response?.data || err.message
      );
    },
  });

  return { ...cartQuery, add, remove };
};
