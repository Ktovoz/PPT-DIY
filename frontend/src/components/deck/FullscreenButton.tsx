import { Maximize, Minimize } from 'lucide-react';
import { useFullscreen } from '@/hooks/useFullscreen';

export function FullscreenButton() {
  const { isFullscreen, toggle } = useFullscreen();

  return (
    <button
      onClick={toggle}
      className="fixed bottom-6 left-6 z-50 glass p-2.5 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
      title={isFullscreen ? '退出全屏 (F)' : '全屏 (F)'}
    >
      {isFullscreen ? <Minimize className="h-4 w-4" /> : <Maximize className="h-4 w-4" />}
    </button>
  );
}
