import { CONSTRUCTS } from './matcher.mjs';

export const QUESTIONS = [
  {
    id: 'agency',
    label: {
      en: 'Compatibilism ↔ Incompatibilism',
      zh: '相容論 ↔ 不相容論',
    },
    prompt: {
      en: 'Can freedom or moral responsibility exist even when an action is fully determined by prior causes?',
      zh: '即使一個人的行動完全由先前原因決定，他仍可能是自由的，或需要為該行動負道德責任嗎？',
    },
    note: {
      en: 'This asks whether freedom and determinism can coexist. It does not ask whether determinism is actually true.',
      zh: '這題問的是自由與決定論能否並存，不是問決定論是否真的成立。',
    },
    endpoints: {
      A: {
        label: { en: 'Compatibilism', zh: '相容論' },
        detail: {
          en: 'Yes. Freedom or responsibility can coexist with causal determinism.',
          zh: '可以。自由或責任可以與因果決定論並存。',
        },
      },
      B: {
        label: { en: 'Incompatibilism', zh: '不相容論' },
        detail: {
          en: 'No. Determinism rules out the relevant kind of freedom or responsibility.',
          zh: '不可以。決定論會排除相關意義上的自由或責任。',
        },
      },
    },
  },
  {
    id: 'self',
    label: {
      en: 'Permanent independent self ↔ No permanent independent self',
      zh: '永久、獨立的自我 ↔ 不存在永久、獨立的自我',
    },
    prompt: {
      en: 'Does a person have a lasting, independent self or subject beneath changing experiences and conditions?',
      zh: '在不斷變化的經驗與身心條件之下，一個人是否仍有持續存在、獨立的自我或主體？',
    },
    note: {
      en: 'This is a metaphysical question. It is not asking whether people exist or have everyday identities.',
      zh: '這是形上學問題，不是在問人是否存在，或日常生活中是否具有身份認同。',
    },
    endpoints: {
      A: {
        label: { en: 'Permanent independent self', zh: '永久、獨立的自我' },
        detail: {
          en: 'A persisting, independent self or subject exists in a robust sense.',
          zh: '存在一個具有持續性、相對獨立意義上的自我或主體。',
        },
      },
      B: {
        label: { en: 'No permanent independent self', zh: '不存在永久、獨立的自我' },
        detail: {
          en: 'There is no permanent, independent self of that kind.',
          zh: '不存在這種永久且獨立的自我。',
        },
      },
    },
  },
  {
    id: 'epistemicJustification',
    label: {
      en: 'A priori justification ↔ Experience-dependent justification',
      zh: '先驗正當化 ↔ 經驗依賴的正當化',
    },
    prompt: {
      en: 'Can at least some substantive knowledge be justified independently of sensory or empirical experience?',
      zh: '是否有一些實質性的知識，可以不依賴感官或經驗資料而獲得正當化？',
    },
    note: {
      en: 'This concerns what knowledge depends on for its justification, not whether you generally prefer reasoning or observation.',
      zh: '這題關乎知識的正當化依賴什麼，不是在問你平常比較喜歡推理還是觀察。',
    },
    endpoints: {
      A: {
        label: { en: 'A priori justification', zh: '先驗正當化' },
        detail: {
          en: 'At least some substantive knowledge can be justified independently of sensory experience.',
          zh: '至少有一些實質性知識，可以不依賴感官經驗而獲得正當化。',
        },
      },
      B: {
        label: { en: 'Experience-dependent justification', zh: '經驗依賴的正當化' },
        detail: {
          en: 'Substantive knowledge depends on experience or empirical input for its justification.',
          zh: '實質性知識的正當化依賴經驗或經驗資料。',
        },
      },
    },
  },
  {
    id: 'ethicalConflictPriority',
    label: {
      en: 'Consequences ↔ Duties / constraints',
      zh: '結果 ↔ 義務／限制',
    },
    prompt: {
      en: 'When the best expected outcome conflicts with a duty, right or moral constraint, which should take priority?',
      zh: '當預期能帶來最好結果的做法，與某項義務、權利或道德限制衝突時，哪一方應優先？',
    },
    note: {
      en: 'Choose what should take priority in a genuine conflict. This does not classify every kind of moral theory.',
      zh: '請選擇在真正衝突時應優先考慮的一方。這題不代表所有倫理學理論的完整分類。',
    },
    endpoints: {
      A: {
        label: { en: 'Consequences', zh: '結果' },
        detail: {
          en: 'Expected outcomes should take priority when resolving the conflict.',
          zh: '處理衝突時，預期結果應具有優先性。',
        },
      },
      B: {
        label: { en: 'Duties / constraints', zh: '義務／限制' },
        detail: {
          en: 'Some duties, rights or constraints can take priority even when violating them would improve the outcome.',
          zh: '即使違反某些義務、權利或限制能改善結果，它們仍可能具有優先性。',
        },
      },
    },
  },
  {
    id: 'moralScope',
    label: {
      en: 'Universal / impartial ↔ Role- / relationship-sensitive',
      zh: '普遍／公正無私 ↔ 重視角色／關係',
    },
    prompt: {
      en: 'Should moral obligations apply impartially across people, or can relationships and social roles legitimately create different duties or priorities?',
      zh: '道德義務是否應不偏不倚地適用於所有人，還是人際關係與社會角色可以合理地產生不同義務或優先順序？',
    },
    note: {
      en: 'A role-sensitive view need not reject universal principles. Choose the emphasis that best fits your view.',
      zh: '重視角色與關係，不代表必然否定普遍原則。請選擇最接近你立場的方向。',
    },
    endpoints: {
      A: {
        label: { en: 'Universal / impartial', zh: '普遍／公正無私' },
        detail: {
          en: 'Moral obligations should generally apply impartially across people.',
          zh: '道德義務原則上應不偏不倚地適用於不同的人。',
        },
      },
      B: {
        label: { en: 'Role- / relationship-sensitive', zh: '重視角色／關係' },
        detail: {
          en: 'Relationships, roles or circumstances can legitimately create differentiated obligations.',
          zh: '人際關係、角色或具體情境可以合理地產生不同的義務。',
        },
      },
    },
  },
];

const VALID_ANSWERS = new Set(['A', 'B', 'mixed', 'third', 'skip']);

export function prepareAnswers(input = {}) {
  if (input === null || typeof input !== 'object' || Array.isArray(input)) {
    throw new TypeError('Answers must be an object keyed by construct.');
  }

  for (const key of Object.keys(input)) {
    if (!CONSTRUCTS.includes(key)) throw new Error(`Unknown construct: ${key}`);
  }

  const normalized = {};
  for (const question of QUESTIONS) {
    const answer = Object.hasOwn(input, question.id) ? input[question.id] : 'skip';
    if (!VALID_ANSWERS.has(answer)) {
      throw new Error(`Invalid answer for ${question.id}: ${answer}`);
    }
    normalized[question.id] = answer;
  }
  return normalized;
}
