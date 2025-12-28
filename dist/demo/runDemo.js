import { processInvoice } from "../engine/processor.js";
const invoice1 = {
    vendor: "Supplier GmbH",
    rawText: "Leistungsdatum 05.02.2024",
    invoiceNumber: "INV-A-003"
};
export function runDemo() {
    return processInvoice(invoice1);
}
