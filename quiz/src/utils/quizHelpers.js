export const getShuffledQuestions = (bank, limit) => {
  const shuffled = [...bank].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, limit);
};