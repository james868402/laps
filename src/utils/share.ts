import html2canvas from 'html2canvas';

export async function generateShareImage(element: HTMLElement): Promise<HTMLCanvasElement | null> {
  try {
    const canvas = await html2canvas(element, {
      backgroundColor: '#FAF7F2',
      scale: 2,
      useCORS: true,
      allowTaint: true,
    });
    return canvas;
  } catch (err) {
    console.error('生成分享图片失败:', err);
    return null;
  }
}

export function downloadImage(canvas: HTMLCanvasElement, filename: string): void {
  const link = document.createElement('a');
  link.download = filename;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fallback for older browsers
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const success = document.execCommand('copy');
    document.body.removeChild(textarea);
    return success;
  }
}

export function shareViaWebShare(text: string, url: string): boolean {
  if (navigator.share) {
    navigator.share({ title: 'LAPS 现代生活适应模式测试', text, url }).catch(() => {});
    return true;
  }
  return false;
}

export function shareToWeibo(text: string, url: string, imageUrl?: string): Window | null {
  let shareUrl = `https://service.weibo.com/share/share.php?title=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`;
  if (imageUrl) {
    shareUrl += `&pic=${encodeURIComponent(imageUrl)}`;
  }
  return window.open(shareUrl, '_blank', 'width=600,height=500');
}

export async function shareToXiaohongshu(text: string, resultCardRef?: HTMLElement | null): Promise<string> {
  if (resultCardRef) {
    const canvas = await generateShareImage(resultCardRef);
    if (canvas) {
      downloadImage(canvas, 'LAPS-share-xiaohongshu.png');
    }
  }
  await copyToClipboard(text);
  return '图片已保存，文案已复制，请打开小红书App粘贴发布';
}

export async function shareToDouyin(text: string, resultCardRef?: HTMLElement | null): Promise<string> {
  if (resultCardRef) {
    const canvas = await generateShareImage(resultCardRef);
    if (canvas) {
      downloadImage(canvas, 'LAPS-share-douyin.png');
    }
  }
  await copyToClipboard(text);
  return '图片已保存，文案已复制，请打开抖音App粘贴发布';
}
