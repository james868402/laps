import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-dark-brown text-cream/80 mt-16">
      <div className="max-w-6xl mx-auto px-5 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <img src="./logo.png" alt="LAPS" className="w-6 h-6 brightness-0 invert" />
              <span className="text-cream font-bold text-lg tracking-wide">LAPS</span>
            </div>
            <p className="text-sm leading-relaxed opacity-70">
              Life Adaptation Pattern System<br />
              现代生活适应模式系统<br />
              理解你的适应模式，接纳独一无二的自己。
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-cream font-semibold mb-3 text-sm uppercase tracking-wider opacity-90">快速导航</h4>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <Link to="/" className="hover:text-cream transition-colors opacity-70 hover:opacity-100">首页</Link>
              <Link to="/about" className="hover:text-cream transition-colors opacity-70 hover:opacity-100">关于LAPS</Link>
              <Link to="/test" className="hover:text-cream transition-colors opacity-70 hover:opacity-100">开始测试</Link>
              <Link to="/gallery" className="hover:text-cream transition-colors opacity-70 hover:opacity-100">人格图鉴</Link>
              <Link to="/faq" className="hover:text-cream transition-colors opacity-70 hover:opacity-100">常见问题</Link>
            </div>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-cream font-semibold mb-3 text-sm uppercase tracking-wider opacity-90">法律信息</h4>
            <p className="text-xs leading-relaxed opacity-60">
              本网站所有测试数据仅保存在您的浏览器本地，我们不会收集、存储或上传任何个人信息。
            </p>
            <p className="text-xs opacity-50 mt-4">
              &copy; {new Date().getFullYear()} LAPS. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
