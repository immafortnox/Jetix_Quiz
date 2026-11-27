interface TgHapticFeedback {
  impactOccurred?: (style: 'light' | 'medium' | 'heavy' | 'rigid' | 'soft') => void;
  notificationOccurred?: (type: 'error' | 'success' | 'warning') => void;
  selectionChanged?: () => void;
}

interface TgBackButton {
  show?: () => void;
  hide?: () => void;
  onClick?: (cb: () => void) => void;
  offClick?: (cb: () => void) => void;
}

interface TgUser {
  id?: number;
  first_name?: string;
  last_name?: string;
  username?: string;
}

interface TgCloudStorage {
  getItem?: (key: string, cb: (err: string | null, value?: string) => void) => void;
  getItems?: (
    keys: string[],
    cb: (err: string | null, values?: Record<string, string>) => void
  ) => void;
  setItem?: (key: string, value: string, cb?: (err: string | null, stored?: boolean) => void) => void;
}

interface TelegramWebApp {
  initData?: string;
  platform?: string;
  ready?: () => void;
  expand?: () => void;
  disableVerticalSwipes?: () => void;
  setHeaderColor?: (color: string) => void;
  setBackgroundColor?: (color: string) => void;
  setBottomBarColor?: (color: string) => void;
  openTelegramLink?: (url: string) => void;
  isVersionAtLeast?: (version: string) => boolean;
  HapticFeedback?: TgHapticFeedback;
  BackButton?: TgBackButton;
  CloudStorage?: TgCloudStorage;
  initDataUnsafe?: {
    user?: TgUser;
  };
}

declare global {
  interface Window {
    Telegram?: {
      WebApp?: TelegramWebApp;
    };
  }
}

class TelegramBridge {
  private backHandler: (() => void) | null = null;

  private get webApp(): TelegramWebApp | null {
    return window.Telegram?.WebApp ?? null;
  }

  public isTelegram(): boolean {
    const wa = this.webApp;
    if (!wa) return false;
    return Boolean(
      (wa.initData && wa.initData.length > 0) ||
        wa.initDataUnsafe?.user ||
        (wa.platform && wa.platform !== 'unknown')
    );
  }

  public hasCloudStorage(): boolean {
    const wa = this.webApp;
    if (!wa || !wa.CloudStorage) return false;
    if (wa.isVersionAtLeast && !wa.isVersionAtLeast('6.9')) return false;
    return this.isTelegram();
  }

  public cloudGetItems(keys: string[]): Promise<Record<string, string> | null> {
    return new Promise((resolve) => {
      if (!this.hasCloudStorage() || !this.webApp?.CloudStorage?.getItems) {
        resolve(null);
        return;
      }
      let settled = false;
      const done = (val: Record<string, string> | null) => {
        if (settled) return;
        settled = true;
        window.clearTimeout(timer);
        resolve(val);
      };
      const timer = window.setTimeout(() => done(null), 5000);
      try {
        this.webApp.CloudStorage.getItems(keys, (err, values) => {
          if (err || !values) {
            done(null);
            return;
          }
          done(values);
        });
      } catch {
        done(null);
      }
    });
  }

  public cloudSetItem(key: string, value: string): Promise<boolean> {
    return new Promise((resolve) => {
      if (!this.hasCloudStorage() || !this.webApp?.CloudStorage?.setItem) {
        resolve(false);
        return;
      }
      if (value.length > 4090) {
        resolve(false);
        return;
      }
      let settled = false;
      const done = (ok: boolean) => {
        if (settled) return;
        settled = true;
        window.clearTimeout(timer);
        resolve(ok);
      };
      const timer = window.setTimeout(() => done(false), 5000);
      try {
        this.webApp.CloudStorage.setItem(key, value, (err, stored) => {
          done(!err && stored !== false);
        });
      } catch {
        done(false);
      }
    });
  }

  public init(): void {
    const wa = this.webApp;
    if (!wa) return;
    const safeCall = (fn?: () => void) => {
      try {
        fn?.();
      } catch {
        // Ignore unsupported Telegram WebApp methods on older clients
      }
    };
    safeCall(() => wa.ready?.());
    safeCall(() => wa.expand?.());
    safeCall(() => {
      if (!wa.isVersionAtLeast || wa.isVersionAtLeast('7.7')) {
        wa.disableVerticalSwipes?.();
      }
    });
    safeCall(() => {
      if (!wa.isVersionAtLeast || wa.isVersionAtLeast('6.1')) {
        wa.setHeaderColor?.('#D6D6D6');
        wa.setBackgroundColor?.('#D6D6D6');
      }
    });
    safeCall(() => {
      if (!wa.isVersionAtLeast || wa.isVersionAtLeast('7.10')) {
        wa.setBottomBarColor?.('#D6D6D6');
      }
    });
  }

  public getPlayerName(fallback: string): string {
    const user = this.webApp?.initDataUnsafe?.user;
    if (!user) return fallback;
    if (user.first_name) {
      return user.last_name ? `${user.first_name} ${user.last_name}` : user.first_name;
    }
    if (user.username) return `@${user.username}`;
    return fallback;
  }

  public impact(style: 'light' | 'medium' | 'heavy' = 'light'): void {
    try {
      this.webApp?.HapticFeedback?.impactOccurred?.(style);
    } catch {
      // Ignore
    }
  }

  public notify(type: 'success' | 'error' | 'warning'): void {
    try {
      this.webApp?.HapticFeedback?.notificationOccurred?.(type);
    } catch {
      // Ignore
    }
  }

  public selection(): void {
    try {
      this.webApp?.HapticFeedback?.selectionChanged?.();
    } catch {
      // Ignore
    }
  }

  public setBackButton(visible: boolean, onBack?: () => void): void {
    const bb = this.webApp?.BackButton;
    if (!bb) return;
    try {
      if (this.backHandler && bb.offClick) {
        bb.offClick(this.backHandler);
        this.backHandler = null;
      }
      if (visible && onBack) {
        this.backHandler = onBack;
        bb.onClick?.(onBack);
        bb.show?.();
      } else {
        bb.hide?.();
      }
    } catch {
      // Ignore
    }
  }

  public async shareText(
    text: string
  ): Promise<'telegram' | 'share' | 'clipboard' | 'canceled' | 'failed'> {
    // 1. Inside Telegram Mini App: open native Telegram share sheet
    if (this.isTelegram() && this.webApp?.openTelegramLink) {
      try {
        const shareUrl = `https://t.me/share/url?url=${encodeURIComponent(
          window.location.href
        )}&text=${encodeURIComponent(text)}`;
        this.webApp.openTelegramLink(shareUrl);
        return 'telegram';
      } catch {
        // Fallback below
      }
    }

    // 2. Mobile Web Share API
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({ text });
        return 'share';
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return 'canceled';
        }
        // Fallback to clipboard if unsupported or blocked
      }
    }

    // 3. Clipboard API
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        return 'clipboard';
      } catch {
        // Fallback textarea copy
      }
    }

    // 4. Legacy textarea fallback
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      return 'clipboard';
    } catch {
      return 'failed';
    }
  }
}

export const tg = new TelegramBridge();
