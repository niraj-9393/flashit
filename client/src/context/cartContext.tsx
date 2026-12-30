import React, {
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import { AuthContext } from "./authContext";
import axios from "axios";
import { backendUrl } from "@/lib/constants";

type Product = {
  _id: string;
  title: string;
  price: number;
  descriptions: string;
  images: string[];
};

type CartItem = {
  _id: string;
  product: Product;
  quantity: number;
};

type Cart = {
  _id: string;
  user: string;
  items: CartItem[];
};

type CartContextType = {
  cart: Cart | null;
  isCartPending: boolean;
  cartError: string | null;
  refreshCart: () => Promise<void>;
};

export const CartContext =
  React.createContext<CartContextType | null>(null);

export function CartProvider({
  children,
}: {
  children: ReactNode;
}) {
  const { isAuthenticated } = useContext(AuthContext)!;

  const [cart, setCart] = useState<Cart | null>(null);

  const [isCartPending, setIsCartPending] =
    useState<boolean>(false);

  const [cartError, setCartError] =
    useState<string | null>(null);

  const refreshCart = useCallback(async () => {
    if (!isAuthenticated) return;

    try {
      setIsCartPending(true);
      setCartError(null);

      const response = await axios.get(
        `${backendUrl}/cart`,
        {
          withCredentials: true,
        }
      );

      setCart(response.data.data);
    } catch (error) {
      setCart(null);

      if (error instanceof Error) {
        setCartError(error.message);
      } else {
        setCartError("Failed to fetch cart information");
      }
    } finally {
      setIsCartPending(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    void refreshCart();
  }, [refreshCart]);

  return (
    <CartContext.Provider
      value={{
        cart: isAuthenticated ? cart : null,
        isCartPending: isAuthenticated && isCartPending,
        cartError: isAuthenticated ? cartError : null,
        refreshCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}