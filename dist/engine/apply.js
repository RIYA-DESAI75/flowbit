export function applyMemory(invoice, memories) {
    let newInvoice = { ...invoice };
    let applied = false;
    let auditTrail = [];
    for (const mem of memories) {
        if (mem.type === "VendorMemory" &&
            mem.mapping.rawField === "Leistungsdatum" &&
            mem.mapping.mappedField === "serviceDate" &&
            invoice.rawText.startsWith("Leistungsdatum ")) {
            // Extract date from rawText
            const dateMatch = invoice.rawText.match(/Leistungsdatum (\d{2})\.(\d{2})\.(\d{4})/);
            if (dateMatch) {
                // Convert to YYYY-MM-DD
                newInvoice.serviceDate = `${dateMatch[3]}-${dateMatch[2]}-${dateMatch[1]}`;
                applied = true;
                auditTrail.push({
                    step: "apply",
                    timestamp: "2024-04-24T11:00:02Z",
                    details: "Applied serviceDate mapping automatically"
                });
            }
        }
    }
    return {
        invoice: newInvoice,
        corrections: [],
        auditTrail
    };
}
