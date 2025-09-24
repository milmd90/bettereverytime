export const TESTING_FLAG = 'bet-testing';
export const BANNER_CLOSED_FLAG = 'bet-banner-closed';
export const TABULATOR_WELCOME_FLAG = 'bet-tabulator-welcome';

export function hasLocalFlag(flag: string): boolean {
  return localStorage.getItem(flag) === 'true';
}

export function setLocalFlag(flag: string): void {
  localStorage.setItem(flag, 'true');
}