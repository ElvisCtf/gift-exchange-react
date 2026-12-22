import React, { useEffect, useState } from 'react';
import { DownloadAppSvg, ShareArrowSvg } from './CartoonIcons';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

const DISMISS_KEY = 'santa_spin_install_dismissed_v1';

function isStandaloneMode(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    Boolean((window.navigator as unknown as { standalone?: boolean }).standalone)
  );
}

function isIosSafari(): boolean {
  if (typeof window === 'undefined') return false;
  const ua = window.navigator.userAgent;
  const isIos = /iPad|iPhone|iPod/.test(ua);
  const isSafari = /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS/.test(ua);
  return isIos && isSafari;
}

export const InstallPromptBanner: React.FC = () => {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showIosTip, setShowIosTip] = useState(false);
  const [dismissed, setDismissed] = useState(() => {
    if (typeof window === 'undefined') return true;
    return window.localStorage.getItem(DISMISS_KEY) === '1' || isStandaloneMode();
  });

  useEffect(() => {
    if (dismissed || isStandaloneMode()) return;

    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);

    if (isIosSafari()) {
      setShowIosTip(true);
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
    };
  }, [dismissed]);

  const handleDismiss = () => {
    setDismissed(true);
    try {
      window.localStorage.setItem(DISMISS_KEY, '1');
    } catch {
      // ignore
    }
  };

  const handleInstallAndroid = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setDeferredPrompt(null);
      setDismissed(true);
    }
  };

  if (dismissed) return null;

  // Android / Chrome install prompt
  if (deferredPrompt) {
    return (
      <div className="comic-card-sm flex items-center justify-between gap-3 rounded-2xl bg-[#F7C948] px-3.5 py-2.5 text-[#1E2D24]">
        <div className="min-w-0">
          <p className="font-display text-sm font-bold leading-tight">
            Install Santa Spin App
          </p>
          <p className="text-[11px] font-bold text-[#1E2D24]/80">
            Play 100% offline anytime
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={handleInstallAndroid}
            className="comic-btn-sm flex items-center gap-1 rounded-xl bg-[#1F6F4A] px-3 py-1.5 font-display text-xs font-bold text-[#FFFDF7] active:translate-y-0.5"
          >
            <DownloadAppSvg className="h-3.5 w-3.5" />
            <span>Install</span>
          </button>
          <button
            type="button"
            onClick={handleDismiss}
            className="comic-btn-sm flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FFFDF7] font-display text-xl font-bold leading-none text-[#1E2D24] active:translate-y-0.5"
            aria-label="Dismiss install banner"
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>
      </div>
    );
  }

  // Subtle iOS Safari tip
  if (showIosTip) {
    return (
      <div className="comic-card-sm flex items-center justify-between gap-2 rounded-2xl bg-[#FFFDF7] px-3.5 py-2 text-xs font-bold text-[#1E2D24]">
        <p className="flex flex-wrap items-center gap-1 leading-snug">
          <span>Install on iPhone: tap</span>
          <span className="inline-flex items-center gap-0.5 rounded-md border border-[#1E2D24] bg-[#FDF6E7] px-1.5 py-0.5 font-extrabold">
            <ShareArrowSvg className="h-3 w-3" /> Share
          </span>
          <span>then</span>
          <strong className="font-display text-[#D63447]">Add to Home Screen</strong>
        </p>
        <button
          type="button"
          onClick={handleDismiss}
          className="comic-btn-sm flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FDF6E7] font-display text-xl font-bold leading-none text-[#1E2D24] active:translate-y-0.5"
          aria-label="Dismiss iOS install tip"
        >
          <span aria-hidden="true">×</span>
        </button>
      </div>
    );
  }

  return null;
};
