import { RefObject, useEffect, useRef, useState } from "react";
import { Product } from "../interfaces/interfaces";

interface UseProductProps {
  onChange?: (product: Product, count: number) => void;
  product: Product;
  value?: number;
}

export const useProduct = ({
  onChange,
  product,
  value = 0,
}: UseProductProps) => {
  const [counter, setCounter] = useState<number>(value);

  const isControlled: RefObject<boolean> = useRef<boolean>(!!onChange);

  const increaseBy = (value: number): void => {
    if (isControlled.current) {
      return onChange!(product, value);
    }

    const newValue: number = Math.max(counter + value, 0);
    setCounter(newValue);
    onChange && onChange(product, newValue);
  };

  useEffect(() => {
    setCounter(value);
  }, [value]);

  return {
    counter,
    increaseBy,
  };
};
