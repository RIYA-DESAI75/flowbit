export function learn(invoice, decision) {
    // Simulate memory update for this vendor
    if (invoice.vendor === "Supplier GmbH" &&
        invoice.rawText.startsWith("Leistungsdatum ") &&
        decision.confidence === 0.92) {
        return [
            "VendorMemory reinforced: Supplier GmbH serviceDate mapping"
        ];
    }
    return [];
}
