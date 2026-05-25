import { useState, useRef } from 'react';
import {
  generateShareImage,
  downloadImage,
  copyToClipboard,
  shareViaWebShare,
  shareToWeibo,
  shareToXiaohongshu,
  shareToDouyin,
} from '../utils/share';

interface Props {
  resultCardRef: React.RefObject<HTMLDivElement | null>;
  momentsCopy: string;
  nickname: string;
}

type SharingPlatform = 'image' | 'copy' | 'share' | 'weibo' | 'xiaohongshu' | 'douyin' | null;

export default function ShareButton({ resultCardRef, momentsCopy, nickname }: Props) {
  const [copySuccess, setCopySuccess] = useState(false);
  const [loading, setLoading] = useState<SharingPlatform>(null);
  const [toast, setToast] = useState('');
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(''), 2500);
  }

  async function handleCopy() {
    const ok = await copyToClipboard(momentsCopy);
    if (ok) {
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    }
  }

  async function handleGenerateImage() {
    if (!resultCardRef.current) return;
    setLoading('image');
    const canvas = await generateShareImage(resultCardRef.current);
    setLoading(null);
    if (canvas) {
      canvasRef.current = canvas;
      downloadImage(canvas, `LAPS-${nickname}.png`);
    } else {
      showToast('图片生成失败，请重试');
    }
  }

  function handleShare() {
    const shared = shareViaWebShare(momentsCopy, window.location.href);
    if (!shared) {
      handleCopy();
    }
  }

  function handleShareWeibo() {
    setLoading('weibo');
    const popup = shareToWeibo(momentsCopy, window.location.href);
    // 延迟检查弹窗是否被拦截
    setTimeout(() => {
      setLoading(null);
      if (!popup) {
        showToast('弹窗被拦截，请允许本站弹出窗口后重试');
      }
    }, 500);
  }

  async function handleShareXiaohongshu() {
    if (!resultCardRef.current) return;
    setLoading('xiaohongshu');
    const msg = await shareToXiaohongshu(momentsCopy, resultCardRef.current);
    setLoading(null);
    showToast(msg);
  }

  async function handleShareDouyin() {
    if (!resultCardRef.current) return;
    setLoading('douyin');
    const msg = await shareToDouyin(momentsCopy, resultCardRef.current);
    setLoading(null);
    showToast(msg);
  }

  function buttonLabel(platform: SharingPlatform, defaultLabel: string, loadingLabel: string) {
    if (loading === platform) return loadingLabel;
    return defaultLabel;
  }

  return (
    <div className="flex flex-col items-center gap-3">
      {toast && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 bg-forest text-cream px-5 py-3 rounded-xl shadow-lg z-50 text-sm font-medium animate-toast-in">
          {toast}
        </div>
      )}

      <div className="flex flex-wrap gap-3 justify-center">
        <button
          onClick={handleGenerateImage}
          disabled={loading !== null}
          className="px-6 py-3 bg-forest text-cream rounded-xl font-medium hover:bg-forest-dark transition-colors disabled:opacity-60"
        >
          {buttonLabel('image', '保存分享图片', '生成中...')}
        </button>

        <button
          onClick={handleCopy}
          disabled={loading !== null}
          className="px-6 py-3 border-2 border-forest text-forest rounded-xl font-medium hover:bg-moss transition-colors disabled:opacity-60"
        >
          {copySuccess ? '已复制！' : '复制朋友圈文案'}
        </button>

        {typeof navigator.share === 'function' && (
          <button
            onClick={handleShare}
            disabled={loading !== null}
            className="px-6 py-3 border-2 border-warm-brown text-mid-brown rounded-xl font-medium hover:bg-card-bg transition-colors disabled:opacity-60"
          >
            分享给好友
          </button>
        )}
      </div>

      <div className="flex flex-wrap gap-3 justify-center">
        <button
          onClick={handleShareWeibo}
          disabled={loading !== null}
          className="px-5 py-2.5 bg-[#E6162D] text-white rounded-xl font-medium hover:bg-[#C41226] transition-colors text-sm disabled:opacity-60"
        >
          {buttonLabel('weibo', '分享到微博', '跳转中...')}
        </button>

        <button
          onClick={handleShareXiaohongshu}
          disabled={loading !== null}
          className="px-5 py-2.5 bg-[#FE2C55] text-white rounded-xl font-medium hover:bg-[#E0264A] transition-colors text-sm disabled:opacity-60"
        >
          {buttonLabel('xiaohongshu', '分享到小红书', '处理中...')}
        </button>

        <button
          onClick={handleShareDouyin}
          disabled={loading !== null}
          className="px-5 py-2.5 bg-[#010101] text-white rounded-xl font-medium hover:bg-[#222] transition-colors text-sm disabled:opacity-60"
        >
          {buttonLabel('douyin', '分享到抖音', '处理中...')}
        </button>
      </div>
    </div>
  );
}
