export const BANNER_CLOSED_FLAG = 'bet-banner-closed';

export function hasLocalFlag(flag: string): boolean {
  return localStorage.getItem(flag) === 'true';
}

export function setLocalFlag(flag: string): void {
  localStorage.setItem(flag, 'true');
}