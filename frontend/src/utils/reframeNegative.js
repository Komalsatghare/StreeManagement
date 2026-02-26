/**
 * Reframes a negative self-statement into a kind, positive affirmation.
 * Uses simple pattern matching; can be replaced with an API later.
 * @param {string} text - What the user said (e.g. "I'm ugly")
 * @returns {string} - A gentle, positive reframe
 */
export function reframeNegative(text) {
  if (!text || typeof text !== 'string') {
    return "Your feelings are valid. You are worthy of kindness, including from yourself.";
  }

  const lower = text.trim().toLowerCase();

  const reframes = [
    {
      pattern: /ugly|unattractive|not beautiful|hideous|look bad/i,
      response: "You're beautiful. Beauty by heart is more important, and you have that.",
    },
    {
      pattern: /not good enough|not enough|inadequate|failure|fail/i,
      response: "You are enough just as you are. Growth doesn't mean you're lacking—it means you're learning.",
    },
    {
      pattern: /stupid|dumb|not smart|idiot/i,
      response: "You are capable and your mind has its own strengths. Intelligence comes in many forms.",
    },
    {
      pattern: /worthless|no value|useless/i,
      response: "You have inherent worth. Your presence matters more than you know.",
    },
    {
      pattern: /unlovable|nobody loves|can't be loved/i,
      response: "You are worthy of love. Being yourself is enough to be loved.",
    },
    {
      pattern: /fat|overweight|too big|body (is )?bad/i,
      response: "Your body carries you through life. It deserves kindness and respect—including from you.",
    },
    {
      pattern: /lonely|alone|no one (cares|likes)|friendless/i,
      response: "You matter. Connection is possible, and it often starts with being gentle with yourself.",
    },
    {
      pattern: /anxious|anxiety|stressed|overwhelmed/i,
      response: "It's okay to feel this way. You're not broken—you're human. This feeling will pass.",
    },
    {
      pattern: /depressed|sad|hopeless/i,
      response: "Your feelings are valid. You don't have to be okay right now. Small steps still count.",
    },
    {
      pattern: /hate myself|dislike myself|can't stand (myself|me)/i,
      response: "You deserve the same compassion you'd give a friend. You're worthy of it.",
    },
  ];

  for (const { pattern, response } of reframes) {
    if (pattern.test(lower)) return response;
  }

  return "What you shared matters. You are worthy of kindness, including from yourself. Be gentle with you.";
}
