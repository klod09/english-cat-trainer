type CatMood = 'read' | 'listen' | 'award' | 'cheer';

const accessories: Partial<Record<CatMood, { emoji: string; label: string }>> = {
  listen: { emoji: '🎧', label: 'в наушниках' },
  award: { emoji: '🏆', label: 'с наградой' },
  cheer: { emoji: '✨', label: 'радуется успеху' },
};

/** Decorative character; illustration stays consistent between learning screens. */
export function Cat({ mood = 'read', className = '' }: { mood?: CatMood; className?: string }) {
  const accessory = accessories[mood];
  return (
    <div className={`cat ${className}`} data-mood={mood}>
      <img src="/cat.svg" alt={accessory ? `Рыжий кот Рыжик ${accessory.label}` : 'Рыжий кот Рыжик с книгой'} />
      {accessory && <span className="cat-accessory" aria-hidden="true">{accessory.emoji}</span>}
    </div>
  );
}
