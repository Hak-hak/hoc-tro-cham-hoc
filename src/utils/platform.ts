import { useEffect, useState } from 'react';

/* eslint-disable @typescript-eslint/no-explicit-any */
export function use(name: string): Promise<any> {
  const c = (window as any).claude;
  return c?.use ? c.use(name).catch(() => null) : Promise.resolve(null);
}

export function useCapability(name: string): any {
  const [cap, setCap] = useState<any>(null);
  useEffect(() => {
    let alive = true;
    use(name).then((c) => alive && setCap(() => c));
    return () => {
      alive = false;
    };
  }, [name]);
  return cap;
}
