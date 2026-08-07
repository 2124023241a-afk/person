export type ToastKind = "info" | "success" | "error";

export interface ToastMessage {
  id: number;
  message: string;
  kind: ToastKind;
}

export interface ConfirmRequest {
  title?: string;
  message: string;
  confirmLabel: string;
  cancelLabel: string;
  danger?: boolean;
  confirmText?: string;
  confirmTextLabel?: string;
  onConfirm: () => void | Promise<void>;
}

const TOAST_EVENT = "mq-toast";
const CONFIRM_EVENT = "mq-confirm";

export function showToast(message: string, kind: ToastKind = "info") {
  window.dispatchEvent(new CustomEvent(TOAST_EVENT, { detail: { message, kind } }));
}

export function showConfirm(options: ConfirmRequest) {
  window.dispatchEvent(new CustomEvent(CONFIRM_EVENT, { detail: options }));
}
