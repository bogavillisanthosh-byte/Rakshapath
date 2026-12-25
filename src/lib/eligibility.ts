import type { DefencePathway, EligibilityCriteria } from '../types/defence';

export interface EligibilityResult {
  eligible: boolean;
  reasons: string[];
  hasConditionalNote: boolean;
  conditionalNote?: string;
}

export function evaluateEligibility(
  pathway: DefencePathway,
  criteria: EligibilityCriteria,
): EligibilityResult {
  const reasons: string[] = [];
  let conditionalNote: string | undefined;

  // Age check
  if (criteria.age < pathway.minAge) {
    reasons.push(`Minimum age is ${pathway.minAge} yrs`);
  } else if (criteria.age > pathway.maxAge) {
    reasons.push(`Upper age limit is ${pathway.maxAge} yrs`);
  }

  // Stream check
  if (criteria.stream !== 'all') {
    if (pathway.stream === 'PCM' && criteria.stream !== 'PCM') {
      reasons.push('Requires Physics & Mathematics in Class 12');
    } else if (pathway.stream === 'PCB' && criteria.stream !== 'PCB') {
      reasons.push('Requires Physics, Chemistry & Biology (PCB)');
    }
  }

  // Gender check
  if (criteria.gender !== 'all') {
    if (pathway.gender === 'Male' && criteria.gender === 'Female') {
      reasons.push('Open to male candidates only');
    } else if (pathway.gender === 'Female' && criteria.gender === 'Male') {
      reasons.push('Open to female candidates only');
    }
  }

  // Level check
  if (criteria.level !== 'all' && pathway.level !== criteria.level) {
    reasons.push(`Pathway category: ${pathway.levelLabel}`);
  }

  // JEE requirement check
  if (pathway.requiresJee && criteria.hasJee === 'no') {
    conditionalNote = 'Requires JEE Main score for shortlisting';
    reasons.push('JEE Main score required');
  }

  // NEET note
  if (pathway.requiresNeet && reasons.length === 0) {
    conditionalNote = 'Shortlisting based on NEET UG score';
  }

  return {
    eligible: reasons.length === 0,
    reasons,
    hasConditionalNote: Boolean(conditionalNote),
    conditionalNote,
  };
}
