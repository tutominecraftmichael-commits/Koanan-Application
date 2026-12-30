import type { SimpleBank } from './index';
import { terminaleMaths } from './terminaleMaths';
import { terminalePc } from './terminalePc';
import { terminaleSvt } from './terminaleSvt';

const bank: SimpleBank = { ...terminaleMaths, ...terminalePc, ...terminaleSvt };
export default bank;
