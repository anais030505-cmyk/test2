export default function FooterSection() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground-900 text-white">
      <div className="section-container py-14 md:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-1">
            <h3 className="text-xl font-heading font-semibold tracking-wider mb-4">
              SLOWÉL
            </h3>
            <p className="text-white/50 text-sm leading-relaxed font-body">
              천천히 흐르는 고급스러운 쉼.
              <br />
              프리미엄 천연 아로마 오일로 완성하는 우아한 릴렉스 루틴.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-medium text-white mb-4 font-body">바로가기</h4>
            <div className="flex flex-col gap-2.5">
              {['브랜드', '제품', '특장점', '사용법', 'FAQ'].map((item) => (
                <a
                  key={item}
                  href={`#${item === '브랜드' ? 'brand' : item === '제품' ? 'product' : item === '특장점' ? 'features' : item === '사용법' ? 'usage' : 'faq'}`}
                  className="text-white/50 text-sm hover:text-white transition-colors duration-200 font-body"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-medium text-white mb-4 font-body">고객 지원</h4>
            <div className="flex flex-col gap-2.5">
              <a href="#faq" className="text-white/50 text-sm hover:text-white transition-colors duration-200 font-body">
                자주 묻는 질문
              </a>
              <a href="#" className="text-white/50 text-sm hover:text-white transition-colors duration-200 font-body">
                배송 안내
              </a>
              <a href="#" className="text-white/50 text-sm hover:text-white transition-colors duration-200 font-body">
                교환 및 환불
              </a>
              <a href="#" className="text-white/50 text-sm hover:text-white transition-colors duration-200 font-body">
                이용약관
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-medium text-white mb-4 font-body">소식 받기</h4>
            <p className="text-white/50 text-sm leading-relaxed mb-4 font-body">
              SLOWÉL의 새로운 소식과 특별한 혜택을 가장 먼저 만나보세요.
            </p>
            <form
              className="flex"
              data-readdy-form
              action="https://readdy.ai/api/form/d8ik5j5iodfui947uasg"
              method="POST"
            >
              <input
                type="email"
                name="email"
                placeholder="이메일 주소"
                required
                className="flex-1 bg-white/10 border border-white/20 rounded-l-md px-4 py-2.5 text-sm text-white placeholder-white/40 outline-none focus:border-white/40 transition-colors font-body"
              />
              <button
                type="submit"
                className="bg-white text-foreground-900 px-5 py-2.5 rounded-r-md text-sm font-medium whitespace-nowrap cursor-pointer hover:bg-white/90 transition-colors font-body"
              >
                구독
              </button>
            </form>
            <div className="flex items-center gap-4 mt-5">
              {[
                { icon: 'ri-instagram-line', label: 'Instagram' },
                { icon: 'ri-youtube-line', label: 'YouTube' },
                { icon: 'ri-kakao-talk-line', label: 'KakaoTalk' },
              ].map((social) => (
                <a
                  key={social.label}
                  href="#"
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/20 transition-all duration-200"
                  aria-label={social.label}
                >
                  <i className={`${social.icon} text-sm`}></i>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs font-body">
            &copy; {currentYear} SLOWÉL. All rights reserved.
          </p>
          <p className="text-white/30 text-xs font-body">
            SLOWÉL은 의약품이 아니며 질병의 예방, 치료, 개선을 목적으로 하지 않습니다.
          </p>
        </div>
      </div>
    </footer>
  );
}