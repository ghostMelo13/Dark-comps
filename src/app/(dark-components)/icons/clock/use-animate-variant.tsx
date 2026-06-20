import { useAnimate } from "motion/react";
import { useCallback } from "react";

type UseAnimateReturn = ReturnType<typeof useAnimate<SVGGElement>>;

export type AnimateVariantFn = (
  selector: string,
  variant: any,
) => ReturnType<UseAnimateReturn[1]> | undefined;

export function useAnimateVariant(): [
  UseAnimateReturn[0],
  AnimateVariantFn,
  UseAnimateReturn[1],
] {
  const [scope, animate] = useAnimate<SVGGElement>();

  const animateVariant = useCallback<AnimateVariantFn>(
    (selector, variant) => {
      if (!variant) return;
      const { transition, ...values } = variant;
      return animate(selector, values, transition ?? {
        type: "spring",
        stiffness: 800,
        damping: 80,
        mass: 4,
      });
    },
    [animate],
  );

  return [scope, animateVariant, animate];
}