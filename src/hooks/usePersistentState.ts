import { type Dispatch, type SetStateAction, useEffect, useState } from 'react';

const isBrowser = () => typeof window !== 'undefined';

export const usePersistentState = <T,>(
  key: string,
  defaultValue: T,
): readonly [T, Dispatch<SetStateAction<T>>] => {
  const readValue = (): T => {
    if (!isBrowser()) {
      return defaultValue;
    }

    try {
      const raw = window.localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : defaultValue;
    } catch {
      return defaultValue;
    }
  };

  const [value, setValue] = useState<T>(readValue);

  useEffect(() => {
    setValue(readValue());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  useEffect(() => {
    if (!isBrowser()) {
      return;
    }

    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* ignore quota issues */
    }
  }, [key, value]);

  return [value, setValue];
};

