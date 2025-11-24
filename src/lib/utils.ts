export type ClassValue = string | number | null | undefined | boolean;

export const cn = (...classes: ClassValue[]) =>
  classes.filter((value): value is string | number => Boolean(value)).join(' ');

