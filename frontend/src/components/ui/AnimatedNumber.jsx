import React from 'react';
import { useCountUp } from '@/hooks/useCountUp';

function parseNumeric(value) {
  if (typeof value === 'number') return { number: value, prefix: '', suffix: '', decimals: Number.isInteger(value) ? 0 : 1 };
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  const match = trimmed.match(/^([^0-9-]*)(-?[0-9,]+(?:\.[0-9]+)?)([^0-9]*)$/);
  if (!match) return null;
  const [, prefix, numStr, suffix] = match;
  const number = Number(numStr.replace(/,/g, ''));
  if (!Number.isFinite(number)) return null;
  const decimals = numStr.includes('.') ? (numStr.split('.')[1]?.length || 0) : 0;
  return { number, prefix, suffix, decimals };
}

function formatNumber(number, decimals) {
  const fixed = decimals > 0 ? number.toFixed(decimals) : String(Math.round(number));
  const [intPart, frac] = fixed.split('.');
  const withCommas = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return frac ? `${withCommas}.${frac}` : withCommas;
}

export function AnimatedNumber({ value, className }) {
  const parsed = parseNumeric(value);
  const animated = useCountUp(parsed?.number ?? 0, {
    duration: 900,
    decimals: parsed?.decimals ?? 0,
    enabled: Boolean(parsed),
  });

  if (!parsed) return <span className={className}>{value}</span>;

  return (
    <span className={className} aria-label={String(value)}>
      {parsed.prefix}
      {formatNumber(animated, parsed.decimals)}
      {parsed.suffix}
    </span>
  );
}
