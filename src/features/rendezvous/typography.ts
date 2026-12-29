import type React from 'react';

/** « : », « ? » et « % » ne passent jamais seuls à la ligne. */
export const keepSigns = <T extends React.ReactNode>(text: T): T | string => (typeof text === 'string' ? text.replace(/ ([:?!;%])/g, '\u00a0$1') : text);

/** La même règle, guillemets compris, pour un texte de cours : les formules ($…$) ne sont pas touchées. */
export const keepSignsInCourse = (text: string): string => text.split(/(\$[^$]*\$)/).map((part, i) => (i % 2 ? part : part.replace(/ ([:?!;%»])/g, '\u00a0$1').replace(/« /g, '«\u00a0'))).join('');
