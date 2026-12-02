import { useAnimatedCounter } from '../hooks/useAnimatedCounter';

export default function AnimatedCounter({ value, decimals = 0, suffix = '', prefix = '', duration = 750 }) {
  const animated = useAnimatedCounter(value, duration, decimals);
  const formatted = decimals > 0 ? animated.toFixed(decimals) : Math.round(animated).toLocaleString();
  return (
    <span>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
