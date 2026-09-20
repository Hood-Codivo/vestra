// Wallet withdrawals are switched off while the withdraw endpoint is
// unavailable. Every withdraw entry point reads this flag, so flipping it back
// to true re-enables them all.
export const WITHDRAWALS_ENABLED: boolean = false;

export const WITHDRAWALS_UNAVAILABLE_MESSAGE = "Withdrawals are currently unavailable.";
