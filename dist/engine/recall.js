export function recallMemory(invoice) {
    // Simulate found vendor memory for Supplier GmbH
    if (invoice.vendor === "Supplier GmbH") {
        return [{
                type: "VendorMemory",
                mapping: { rawField: "Leistungsdatum", mappedField: "serviceDate" },
                details: "Found vendor memory for Supplier GmbH"
            }];
    }
    return [];
}
