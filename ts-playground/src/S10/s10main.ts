import {readRequests, writeSummary, printReport} from "./s10files"
import { buildReport } from "./s10report";
import { validateAll } from "./s10validation";
export {}

function main(): void {
  const raw = readRequests('data/s10requests.json');   // unknown[]
  const { valid, invalid } = validateAll(raw);
  const report = buildReport(valid);
  writeSummary('out/summary.json', report);
  printReport('out/reportInvalidRequests.json', invalid);
  process.exitCode = invalid.length > 0 ? 1 : 0;
}

main();