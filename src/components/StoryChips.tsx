import { useNavigate } from 'react-router-dom';
import { STORY_CHIPS, type StoryChipItem } from '../data/siteData';

export function StoryChips() {
  const navigate = useNavigate();

  const handleTap = (chip: StoryChipItem) => {
    if ('vibrate' in navigator) navigator.vibrate(6);
    if (chip.kind === 'hash') {
      const target = document.querySelector(chip.href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    navigate(chip.href);
  };

  return (
    <div className="story-strip" role="region" aria-label="Quick Jump Highlights">
      <div className="story-track">
        {STORY_CHIPS.map((chip) => (
          <button
            key={chip.id}
            type="button"
            className="story-chip"
            onClick={() => handleTap(chip)}
          >
            <span className="story-ring" aria-hidden="true">
              <span className="story-avatar">{chip.shortTag}</span>
            </span>
            <span className="story-label">{chip.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
