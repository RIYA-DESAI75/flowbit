import { recallMemory } from "./recall.js";
import { applyMemory } from "./apply.js";
import { decide } from "./decide.js";
import { learn } from "./learn.js";
export function processInvoice(invoice) {
    const recalled = recallMemory(invoice);
    const applied = applyMemory(invoice, recalled);
    const decision = decide(applied);
    const updates = learn(invoice, decision);
    return {
        normalizedInvoice: applied.invoice,
        proposedCorrections: applied.corrections,
        requiresHumanReview: decision.requiresHumanReview,
        reasoning: decision.reasoning,
        confidenceScore: decision.confidence,
        memoryUpdates: updates,
        auditTrail: decision.auditTrail
    };
}
