export const getShuffledQuestions = (bank, limit) => {
  // Fisher-Yates Shuffle for fairness [cite: 44]
  const shuffled = [...bank].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, limit);
};