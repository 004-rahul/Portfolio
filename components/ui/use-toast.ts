"use client";

import { useState, useEffect } from "react";

interface Toast {
  id: string;
  title?: string;
  description?: string;
  action?: React.ReactNode;
  variant?: "default" | "destructive";
}

interface ToastState {
  toasts: Toast[];
}

const TOAST_LIMIT = 3;
const TOAST_REMOVE_DELAY = 3000;

export function useToast() {
  const [state, setState] = useState<ToastState>({
    toasts: [],
  });

  useEffect(() => {
    const timeouts: NodeJS.Timeout[] = [];

    state.toasts.forEach((toast) => {
      const timeout = setTimeout(() => {
        toast.id && removeToast(toast.id);
      }, TOAST_REMOVE_DELAY);

      timeouts.push(timeout);
    });

    return () => {
      for (const timeout of timeouts) {
        clearTimeout(timeout);
      }
    };
  }, [state.toasts]);

  function addToast(toast: Omit<Toast, "id">) {
    const id = Math.random().toString(36).substring(2, 9);

    setState((prevState) => {
      const newToasts = [...prevState.toasts];

      if (newToasts.length >= TOAST_LIMIT) {
        newToasts.shift();
      }

      newToasts.push({ ...toast, id });

      return {
        ...prevState,
        toasts: newToasts,
      };
    });

    return id;
  }

  function removeToast(id: string) {
    setState((prevState) => {
      const newToasts = prevState.toasts.filter((toast) => toast.id !== id);

      return {
        ...prevState,
        toasts: newToasts,
      };
    });
  }

  function updateToast(id: string, toast: Partial<Omit<Toast, "id">>) {
    setState((prevState) => {
      const newToasts = prevState.toasts.map((t) =>
        t.id === id ? { ...t, ...toast } : t
      );

      return {
        ...prevState,
        toasts: newToasts,
      };
    });
  }

  return {
    toasts: state.toasts,
    addToast,
    removeToast,
    updateToast,
  };
} 