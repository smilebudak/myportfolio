import { useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { useScrollFrame } from '../../hooks/useScrollFrame';
import { scrollToTop } from '../../lib/scroll';

export const BackToTop = () => {
  const [visible, setVisible] = useState(false);

  useScrollFrame(() => setVisible(window.scrollY > 500));

  return (
    <button
      onClick={scrollToTop}
      className={`fixed bottom-4 right-4 sm:bottom-6 sm:right-6 lg:bottom-8 lg:right-8 p-2.5 sm:p-3 rounded-full bg-gray-900 text-white shadow-lg transition-[opacity,transform] duration-300 z-50 hover:scale-110 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
      aria-label="Back to top"
    >
      <ArrowUp className="w-4 h-4 sm:w-5 sm:h-5" />
    </button>
  );
};
