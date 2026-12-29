import type React from 'react';

/** « : », « ? » et « % » ne passent jamais seuls à la ligne. */
export const keepSigns = <T extends React.ReactNode>(text: T): T | string => (typeof text === 'string' ? text.replace(/ ([:?!;%])/g, '\u00a0$1') : text);
