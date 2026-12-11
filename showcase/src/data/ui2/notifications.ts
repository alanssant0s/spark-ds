export const TOAST_MESSAGE = "Hello, world! This is a toast message.";
export const TOAST_BRAND = "BRAND";
export const TOAST_TIME = "11 mins ago";

export type StackedToast = { id: string; time: string; message: string };

export const STACKED_TOASTS: readonly StackedToast[] = [
  { id: "stack-1", time: "Just Now", message: "See? Just like this." },
  { id: "stack-2", time: "2 seconds ago", message: "Heads up, toasts will stack automatically" },
];
