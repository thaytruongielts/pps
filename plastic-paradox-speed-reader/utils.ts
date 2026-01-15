
export const chunkText = (text: string): string[] => {
  // Split by sentences, but also by phrases (commas, semicolons, etc)
  // to create more natural reading "chunks" for the speed reader.
  const regex = /[^.?!,;:]+[.?!,;:]*/g;
  const matches = text.match(regex);
  if (!matches) return [text];
  
  // Clean chunks and filter empty ones
  return matches.map(m => m.trim()).filter(m => m.length > 0);
};

export const calculateScale10 = (correct: number, total: number): number => {
  if (total === 0) return 0;
  return Math.round((10 * correct / total) * 10) / 10;
};
