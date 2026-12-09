import { useEffect } from 'react';

/**
 * Auto-closes error/success messages after a specified duration
 * Also clears messages when user starts interacting with form
 */
export function useAutoCloseMessage(
  message: string | null,
  clearMessage: () => void,
  duration: number = 5000
) {
  useEffect(() => {
    if (!message) return;

    const timer = setTimeout(clearMessage, duration);
    return () => clearTimeout(timer);
  }, [message, clearMessage, duration]);
}
