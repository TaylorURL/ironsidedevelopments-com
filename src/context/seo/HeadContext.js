import { createContext } from 'react';

/** At build time, a plain object each route writes its head into. Null in the browser. */
export const HeadContext = createContext(null);
