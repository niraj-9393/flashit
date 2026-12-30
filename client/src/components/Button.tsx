import { CartContext } from "@/context/cartContext";
import { backendUrl } from "@/lib/constants";
import axios from "axios";
import { useContext, useState, type ReactNode } from "react";

function Button({
  operation,
  productId,
  children,
  className,
}: {
  operation: string;
  productId: string;
  children: ReactNode;
  className: string;
}) {
  const [isLoading, setIsloading] = useState(false);
  const { refreshCart } = useContext(CartContext)!;

  const handleClick = async () => {
    setIsloading(true);
    try {
      const response = await axios.post(
        `${backendUrl}/cart/update/${productId}`,
        {
          operation,
        },
        {
          withCredentials: true,
        },
      );
      console.log(response);
      await refreshCart();
    } catch (error) {
      console.log(error);
    } finally {
      setIsloading(false);
    }
  };

  return (
    <button onClick={handleClick} disabled={isLoading} className={className}>
      {children}
    </button>
  );
}

export default Button;
