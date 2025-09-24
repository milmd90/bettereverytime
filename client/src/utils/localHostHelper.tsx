export const BANNER_CLOSED_FLAG = 'bet-banner-closed';
export const TABULATOR_TUTORIAL_FLAG = 'bet-tabulator-tutorial';

export function hasLocalFlag(flag: string): boolean {
  return localStorage.getItem(flag) === 'true';
}

export function setLocalFlag(flag: string): void {
  localStorage.setItem(flag, 'true');
}