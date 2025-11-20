import React from 'react';
import ChatWidget from './components/ChatWidget';

const App: React.FC = () => {
  return (
    <div className="min-h-screen font-sans text-gray-700 bg-white selection:bg-orange-100 selection:text-orange-600">
      {/* 1. NAVBAR */}
      <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-sm shadow-sm transition-all duration-300">
        <div className="container mx-auto px-4 md:px-8 h-20 flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center cursor-pointer">
             <img src="https://mpos.vn/images/logo.png" alt="mPOS Logo" className="h-10 w-auto object-contain" onError={(e) => {
               // Fallback if image fails
               e.currentTarget.style.display = 'none';
               e.currentTarget.parentElement!.innerHTML = '<div class="text-3xl font-extrabold tracking-tighter"><span class="text-[#BE1E2D]">m</span><span class="text-[#F6931D]">POS</span><span class="text-gray-500 font-normal text-lg">.vn</span></div>';
             }} />
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8 font-medium text-[15px] text-gray-700">
            {['Trang chủ', 'Giới thiệu', 'Giải pháp', 'Tin tức', 'Hỗ trợ', 'Liên hệ'].map((item) => (
              <a 
                key={item} 
                href="#" 
                className="hover:text-[#F6931D] transition-colors relative group py-2"
              >
                {item}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#F6931D] transition-all group-hover:w-full"></span>
              </a>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="flex items-center gap-4">
             <button className="hidden md:block px-6 py-2.5 rounded-full bg-[#F6931D] text-white font-bold hover:bg-[#d87e10] transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
                Đăng nhập
             </button>
             <a href="#" className="font-medium text-gray-600 hover:text-[#F6931D] transition-colors">Đăng ký</a>
          </div>
        </div>
      </header>

      <main>
        {/* 2. HERO SECTION - TAP TO PHONE */}
        <section className="relative pt-12 pb-20 lg:pt-20 lg:pb-28 overflow-hidden">
          <div className="container mx-auto px-4 md:px-8 flex flex-col lg:flex-row items-center gap-16">
            
            {/* Left Content */}
            <div className="lg:w-1/2 space-y-8 animate-slide-in z-10">
              <h1 className="text-3xl md:text-4xl lg:text-[2.75rem] font-bold text-gray-900 leading-[1.2] uppercase">
                mPOS CẬP NHẬT TÍNH NĂNG <br className="hidden lg:block" />
                TAP TO PHONE - BIẾN CHIẾC <br className="hidden lg:block" />
                ĐIỆN THOẠI THÀNH MÁY POS DI ĐỘNG
              </h1>
              
              <p className="text-base md:text-lg text-gray-600 leading-relaxed max-w-xl text-justify">
                Nhằm mang đến cho các nhà bán hàng giải pháp thanh toán linh hoạt và tiết kiệm hơn, mPOS thông báo cập nhật tính năng Tap to Phone, giúp doanh nghiệp tiếp cận công nghệ thanh toán hiện đại một cách dễ dàng và hiệu quả nhất.
              </p>
              
              {/* CTA Button */}
              <div>
                <button className="px-8 py-3.5 rounded-md bg-[#F6931D] text-white font-bold text-base uppercase shadow-lg shadow-orange-200 hover:bg-[#e58515] transition-all transform hover:-translate-y-1">
                  KHÁM PHÁ NGAY
                </button>
              </div>

              {/* Slider / Page Indicators */}
              <div className="flex items-center gap-2 pt-2">
                <div className="w-8 h-1.5 bg-[#F6931D] rounded-full"></div>
                <div className="w-8 h-1.5 bg-gray-200 rounded-full"></div>
                <div className="w-8 h-1.5 bg-gray-200 rounded-full"></div>
                <div className="w-8 h-1.5 bg-gray-200 rounded-full"></div>
              </div>

              {/* App Download Section */}
              <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center gap-6">
                  {/* Fake QR Code */}
                  <div className="w-24 h-24 bg-white border border-gray-200 p-1 rounded-lg shadow-sm shrink-0">
                      <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://mpos.vn" alt="QR Code" className="w-full h-full" />
                  </div>
                  <div className="space-y-3">
                      <p className="text-sm text-gray-600">Tải ứng dụng mPOS trên Google Play hoặc Apple Store</p>
                      <div className="flex gap-3">
                        <button className="bg-black text-white px-3 py-1.5 rounded-lg flex items-center gap-2 hover:bg-gray-800 transition-colors">
                            <span className="material-symbols-rounded text-2xl">apple</span>
                            <div className="text-left">
                                <div className="text-[8px] uppercase">Download on the</div>
                                <div className="text-xs font-bold leading-none">App Store</div>
                            </div>
                        </button>
                        <button className="bg-black text-white px-3 py-1.5 rounded-lg flex items-center gap-2 hover:bg-gray-800 transition-colors">
                            <span className="material-symbols-rounded text-2xl">play_arrow</span>
                            <div className="text-left">
                                <div className="text-[8px] uppercase">Get it on</div>
                                <div className="text-xs font-bold leading-none">Google Play</div>
                            </div>
                        </button>
                      </div>
                  </div>
              </div>
            </div>

            {/* Right Image */}
            <div className="lg:w-1/2 relative flex justify-center z-10">
                {/* Phone Mockup Background */}
                <div className="relative w-[300px] h-[600px] bg-gray-900 rounded-[40px] border-8 border-gray-800 shadow-2xl overflow-hidden">
                    {/* Screen Content */}
                    <div className="w-full h-full bg-white flex flex-col relative">
                        {/* Status Bar */}
                        <div className="h-8 bg-gray-100 w-full flex justify-between px-4 items-center text-[10px]">
                            <span>9:41</span>
                            <div className="flex gap-1">
                                <span className="material-symbols-rounded text-[10px]">signal_cellular_alt</span>
                                <span className="material-symbols-rounded text-[10px]">wifi</span>
                                <span className="material-symbols-rounded text-[10px]">battery_full</span>
                            </div>
                        </div>
                        
                        {/* App Header */}
                        <div className="bg-[#F6931D] p-4 text-white">
                            <div className="flex justify-between items-center mb-4">
                                <span className="material-symbols-rounded">menu</span>
                                <span className="font-bold">Tap to Phone</span>
                                <span className="material-symbols-rounded">notifications</span>
                            </div>
                        </div>

                        {/* Tap Action Visual */}
                        <div className="flex-1 flex flex-col items-center justify-center relative bg-gray-50">
                             <div className="text-center mb-8">
                                 <p className="text-gray-500 text-sm mb-1">Tổng thanh toán</p>
                                 <h2 className="text-3xl font-bold text-gray-800">3.000.000 ₫</h2>
                             </div>

                             {/* NFC Icon Ripple */}
                             <div className="relative flex items-center justify-center mb-12">
                                 <div className="absolute w-40 h-40 bg-orange-100 rounded-full animate-ping opacity-75"></div>
                                 <div className="absolute w-32 h-32 bg-orange-200 rounded-full animate-pulse opacity-50"></div>
                                 <div className="w-20 h-20 bg-[#F6931D] rounded-full flex items-center justify-center text-white shadow-lg z-10">
                                     <span className="material-symbols-rounded text-4xl">contactless</span>
                                 </div>
                             </div>

                             <p className="text-gray-600 font-medium animate-pulse">Chạm thẻ vào mặt sau điện thoại...</p>

                             {/* Floating Card */}
                             <div className="absolute top-1/2 right-[-40px] bg-red-600 w-32 h-20 rounded-xl shadow-2xl transform -rotate-12 border-2 border-white/20 flex flex-col justify-between p-2 z-20">
                                <div className="w-6 h-4 bg-yellow-300 rounded-sm opacity-80"></div>
                                <div className="text-white/80 text-[8px] tracking-widest">**** 8888</div>
                             </div>
                        </div>
                    </div>
                </div>

                {/* Floating Feature Badges */}
                <div className="absolute top-10 -right-4 bg-white p-2.5 rounded-lg shadow-lg flex items-center gap-2 animate-bounce-slow border-l-4 border-[#F6931D]">
                    <div className="w-8 h-8 bg-orange-50 rounded-full flex items-center justify-center text-[#F6931D]">
                        <span className="material-symbols-rounded text-lg">bolt</span>
                    </div>
                    <div className="text-xs font-bold text-gray-700">Thanh toán<br/>siêu tiện</div>
                </div>

                <div className="absolute bottom-32 -left-12 bg-white p-2.5 rounded-lg shadow-lg flex items-center gap-2 animate-bounce-slow delay-300 border-l-4 border-red-500">
                     <div className="w-8 h-8 bg-red-50 rounded-full flex items-center justify-center text-red-500">
                        <span className="material-symbols-rounded text-lg">savings</span>
                    </div>
                    <div className="text-xs font-bold text-gray-700">Tối ưu<br/>chi phí</div>
                </div>
                
                <div className="absolute top-40 -left-8 bg-white p-2.5 rounded-lg shadow-lg flex items-center gap-2 border-l-4 border-green-500">
                     <div className="w-8 h-8 bg-green-50 rounded-full flex items-center justify-center text-green-500">
                        <span className="material-symbols-rounded text-lg">security</span>
                    </div>
                    <div className="text-xs font-bold text-gray-700">Bảo mật<br/>tuyệt đối</div>
                </div>

                <div className="absolute bottom-10 -right-2 bg-white p-2.5 rounded-lg shadow-lg flex items-center gap-2 border-l-4 border-blue-500">
                     <div className="w-8 h-8 bg-blue-50 rounded-full flex items-center justify-center text-blue-500">
                        <span className="material-symbols-rounded text-lg">all_inclusive</span>
                    </div>
                    <div className="text-xs font-bold text-gray-700">Linh hoạt<br/>không giới hạn</div>
                </div>
            </div>
          </div>
        </section>

        {/* 3. PARTNER LOGOS */}
        <section className="py-10 bg-gray-50 border-t border-b border-gray-100">
            <div className="container mx-auto px-4 overflow-hidden">
                 <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-500">
                     {/* Simple Text Placeholders mimicking logos */}
                     <span className="font-extrabold text-2xl text-blue-600 italic">VietQR</span>
                     <span className="font-bold text-2xl text-[#1A1F71] italic">VISA</span>
                     <span className="font-bold text-2xl text-[#EB001B] italic">MasterCard</span>
                     <span className="font-bold text-2xl text-[#007940]">JCB</span>
                     <span className="font-bold text-2xl text-[#00A4E8] italic">UnionPay</span>
                     <span className="font-extrabold text-xl text-blue-500">napas<span className="text-yellow-400">▲</span></span>
                     <span className="font-bold text-xl text-[#122577]">SAMSUNG<span className="font-normal">pay</span></span>
                     <div className="flex items-center font-medium text-xl"><span className="material-symbols-rounded text-2xl mr-1">apple</span>Pay</div>
                     <div className="flex items-center font-medium text-xl"><span className="text-blue-500 font-bold">G</span> <span className="text-gray-600">Pay</span></div>
                     <div className="font-bold text-xl flex items-center"><span className="material-symbols-rounded text-2xl mr-1">qr_code_2</span> QR Bank</div>
                 </div>
            </div>
        </section>

        {/* 4. FOOTER */}
        <footer className="bg-white pt-12 pb-6 border-t border-gray-200">
            <div className="container mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-4 gap-8 mb-8 text-sm text-gray-600">
                <div>
                    <div className="mb-4">
                        <div className="text-2xl font-extrabold tracking-tighter"><span className="text-[#BE1E2D]">m</span><span className="text-[#F6931D]">POS</span><span className="text-gray-400 font-normal text-lg">.vn</span></div>
                    </div>
                    <p className="mb-4">Giải pháp thanh toán toàn diện cho mọi doanh nghiệp.</p>
                </div>
                <div>
                    <h4 className="font-bold text-gray-900 mb-4 uppercase text-xs tracking-wider">Về mPOS</h4>
                    <ul className="space-y-2">
                        <li><a href="#" className="hover:text-[#F6931D]">Giới thiệu</a></li>
                        <li><a href="#" className="hover:text-[#F6931D]">Tin tức</a></li>
                        <li><a href="#" className="hover:text-[#F6931D]">Tuyển dụng</a></li>
                        <li><a href="#" className="hover:text-[#F6931D]">Liên hệ</a></li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-bold text-gray-900 mb-4 uppercase text-xs tracking-wider">Sản phẩm & Dịch vụ</h4>
                    <ul className="space-y-2">
                        <li><a href="#" className="hover:text-[#F6931D]">SmartPOS Pro</a></li>
                        <li><a href="#" className="hover:text-[#F6931D]">mPOS</a></li>
                        <li><a href="#" className="hover:text-[#F6931D]">TingBox</a></li>
                        <li><a href="#" className="hover:text-[#F6931D]">Thanh toán trả góp 0%</a></li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-bold text-gray-900 mb-4 uppercase text-xs tracking-wider">Hỗ trợ khách hàng</h4>
                    <ul className="space-y-2">
                        <li className="flex items-center gap-2"><span className="material-symbols-rounded text-[#F6931D]">call</span> <span className="font-bold text-lg text-black">1900 63 64 88</span></li>
                        <li className="flex items-center gap-2"><span className="material-symbols-rounded text-[#F6931D]">mail</span> hotro@mpos.vn</li>
                        <li className="flex items-start gap-2"><span className="material-symbols-rounded text-[#F6931D] mt-0.5">location_on</span> Tầng 12, Tòa nhà VTC Online, 18 Tam Trinh, Hai Bà Trưng, Hà Nội</li>
                    </ul>
                </div>
            </div>
            <div className="container mx-auto px-4 border-t border-gray-100 pt-6 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
                <p>© 2025 NextPay Group. All rights reserved.</p>
                <div className="flex gap-4 mt-2 md:mt-0">
                    <a href="#" className="hover:text-gray-900">Điều khoản sử dụng</a>
                    <a href="#" className="hover:text-gray-900">Chính sách bảo mật</a>
                </div>
            </div>
        </footer>
      </main>

      {/* CHAT WIDGET - LUCY AI */}
      <ChatWidget />
    </div>
  );
};

export default App;