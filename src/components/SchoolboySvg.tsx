import { useState } from 'react';
import { Sunrise } from 'lucide-react';
import heroIllustration from '../assets/images/smart_morning_hero_kid_1798214249854.jpg';

interface SchoolboySvgProps {
  size?: 'sm' | 'lg';
}

export function SchoolboySvg({ size = 'lg' }: SchoolboySvgProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const sizeClass =
    size === 'sm'
      ? 'w-28 h-28 sm:w-32 sm:h-32 rounded-[2rem]'
      : 'w-44 h-44 sm:w-56 sm:h-56 lg:w-64 lg:h-64 rounded-[2.5rem]';

  if (imgFailed) {
    return (
      <div
        className={`${sizeClass} mx-auto bg-gradient-to-br from-amber-100 via-sky-100 to-emerald-100 border-4 border-white shadow-[0_18px_40px_-14px_rgba(2,132,199,0.28)] flex items-center justify-center animate-gentle-float`}
      >
        <Sunrise className="w-1/2 h-1/2 text-orange-500" />
      </div>
    );
  }

  return (
    <div className="relative flex items-center justify-center select-none animate-gentle-float">
      <div
        className={`${sizeClass} relative overflow-hidden border-4 border-white bg-sky-100 shadow-[0_20px_44px_-14px_rgba(2,132,199,0.3)]`}
      >
        <img
          src={heroIllustration}
          alt="Smiling school student holding a glowing book toward the morning sunrise"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover object-center"
        />
      </div>
    </div>
  );
}
