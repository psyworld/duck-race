import { MIN_VIEWPORT_WIDTH } from '../../race/constants';

interface DesktopWarningProps {
  visible: boolean;
}

export function DesktopWarning({ visible }: DesktopWarningProps) {
  if (!visible) return null;

  return (
    <div className="desktop-warning" role="alert">
      <p>Лучше открыть гонку на десктопе или расширить окно браузера.</p>
      <p className="desktop-warning-sub">Минимальная ширина: {MIN_VIEWPORT_WIDTH}px</p>
    </div>
  );
}
