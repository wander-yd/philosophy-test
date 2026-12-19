export const CONSTRUCTS = [
  'agency', 'self', 'epistemicJustification',
  'ethicalConflictPriority', 'moralScope',
];

// Transcribed from docs/PROFILE_CATALOG_BATCH_01.md.
// D/Q are evidence-status labels; position is a separate categorical claim.
export const PROFILES = [
  { name: 'Aristotle', cells: { agency: ['Q','contested'], self: ['Q','mixed'], epistemicJustification: ['Q','mixed'], ethicalConflictPriority: ['U',null], moralScope: ['Q','mixed'] } },
  { name: 'David Hume', cells: { agency: ['D','A'], self: ['Q','B'], epistemicJustification: ['Q','mixed'], ethicalConflictPriority: ['U',null], moralScope: ['Q','mixed'] } },
  { name: 'Confucius', cells: { agency: ['U',null], self: ['U',null], epistemicJustification: ['U',null], ethicalConflictPriority: ['U',null], moralScope: ['D','mixed'] } },
  { name: 'Nāgārjuna', cells: { agency: ['U',null], self: ['D','B'], epistemicJustification: ['Q','third'], ethicalConflictPriority: ['U',null], moralScope: ['U',null] } },
  { name: 'Ibn Sīnā (Avicenna)', cells: { agency: ['Q','contested'], self: ['D','A'], epistemicJustification: ['Q','mixed'], ethicalConflictPriority: ['U',null], moralScope: ['U',null] } },
  { name: 'Stoicism', cells: { agency: ['D','A'], self: ['Q','contested'], epistemicJustification: ['Q','mixed'], ethicalConflictPriority: ['U',null], moralScope: ['Q','mixed'] } },
  { name: 'Mohism', cells: { agency: ['U',null], self: ['U',null], epistemicJustification: ['Q','mixed'], ethicalConflictPriority: ['Q','A'], moralScope: ['Q','mixed'] } },
  { name: 'Advaita Vedānta (Śaṅkara)', cells: { agency: ['U',null], self: ['Q','third'], epistemicJustification: ['Q','mixed'], ethicalConflictPriority: ['U',null], moralScope: ['U',null] } },
  { name: 'Madhyamaka', cells: { agency: ['U',null], self: ['Q','B'], epistemicJustification: ['Q','mixed'], ethicalConflictPriority: ['U',null], moralScope: ['U',null] } },
  { name: 'Classical Utilitarianism', cells: { agency: ['U',null], self: ['U',null], epistemicJustification: ['U',null], ethicalConflictPriority: ['D','A'], moralScope: ['D','A'] } },
];

const VALID = new Set(['A','B','mixed','third','skip']);

export function matchProfiles(answers, profiles = PROFILES, minComparable = 2) {
  for (const [key, value] of Object.entries(answers)) {
    if (!CONSTRUCTS.includes(key)) throw new Error(`Unknown construct: ${key}`);
    if (!VALID.has(value)) throw new Error(`Invalid answer for ${key}: ${value}`);
  }

  return profiles.map(profile => {
    let comparable = 0, agreements = 0, directEvidence = 0, qualifiedEvidence = 0;
    const compared = [];

    for (const construct of CONSTRUCTS) {
      const answer = answers[construct];
      if (!answer || answer === 'skip') continue;
      const [status, position] = profile.cells[construct] ?? ['U', null];
      // Unknown and unresolved contested readings are not guessed or scored.
      if (!['D','Q'].includes(status) || !position || position === 'contested') continue;
      comparable++;
      if (status === 'D') directEvidence++;
      if (status === 'Q') qualifiedEvidence++;
      if (answer === position) agreements++;
      compared.push({ construct, answer, profilePosition: position, evidence: status, agrees: answer === position });
    }

    return {
      name: profile.name, comparable, agreements,
      agreementRate: comparable ? agreements / comparable : null,
      directEvidence, qualifiedEvidence, compared,
      eligible: comparable >= minComparable,
    };
  })
    .filter(x => x.eligible)
    .sort((a, b) => b.agreementRate - a.agreementRate
      || b.comparable - a.comparable
      || b.directEvidence - a.directEvidence
      || a.name.localeCompare(b.name));
}
