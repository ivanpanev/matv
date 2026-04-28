import { formatDualPrice } from '@/lib/medusa';

interface DualPriceProps {
  amount: number;
  currencyCode: string;
  className?: string;
  showBothAlways?: boolean;
}

export default function DualPrice({ amount, currencyCode, className = '', showBothAlways = false }: DualPriceProps) {
  const { euro, leva } = formatDualPrice(amount, currencyCode);

  if (!leva && !showBothAlways) {
    return <span className={className}>{euro}</span>;
  }

  return (
    <span className={className}>
      <span className="block font-bold">{euro}</span>
      {leva && <span className="block text-sm opacity-80">{leva}</span>}
    </span>
  );
}
