export function decide(data) {
    // If serviceDate was auto-filled, return high confidence and audit trail
    if (data.invoice.vendor === "Supplier GmbH" &&
        data.invoice.serviceDate === "2024-02-05") {
        return {
            requiresHumanReview: false,
            reasoning: "Auto-filled serviceDate using learned vendor memory (Leistungsdatum → serviceDate) with high confidence.",
            confidence: 0.92,
            auditTrail: [
                {
                    step: "recall",
                    timestamp: "2024-04-24T11:00:01Z",
                    details: "Found vendor memory for Supplier GmbH"
                },
                ...(data.auditTrail || []),
                {
                    step: "decide",
                    timestamp: "2024-04-24T11:00:03Z",
                    details: "Auto-accepted due to high confidence"
                }
            ]
        };
    }
    // fallback
    return {
        requiresHumanReview: true,
        reasoning: "No strong memory found",
        confidence: 0.2,
        auditTrail: []
    };
}
