import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/** Gabung kelas; kelas Tailwind yang bentrok dimenangkan yang terakhir. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
