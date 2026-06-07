export default function FinalCTASection() {
  return (
    <section className="relative py-24 md:py-36 overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            'url(https://storage.readdy-site.link/project_files/e9871b65-571a-4a9e-a5e5-bf0525e9c9ae/0aa34e33-129f-40e8-8b90-697655914a4a_3.png)',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/45 to-black/60" />

      <div className="relative z-10 section-container">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-white/60 text-xs md:text-sm tracking-[0.3em] uppercase mb-6 font-body">
            Start Your Ritual
          </p>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-heading font-semibold text-white mb-6 leading-tight">
            오늘 밤, 당신의 하루를<br />가장 우아하게 닫아보세요
          </h2>
          <p className="text-white/70 text-base md:text-base leading-relaxed mb-10 max-w-xl mx-auto font-body">
            하루의 끝에 필요한 것은 거창한 변화가 아닙니다.
            한 방울의 향, 천천히 쉬는 호흡, 나를 위한 짧은 시간.
            SLOWÉL로 오늘의 속도를 부드럽게 낮춰보세요.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href="#"
              className="inline-flex items-center justify-center px-10 py-3.5 bg-white text-foreground-900 rounded-full font-medium text-sm whitespace-nowrap cursor-pointer transition-all duration-300 hover:bg-white/90 font-body"
            >
              SLOWÉL 시작하기
              <i className="ri-arrow-right-line ml-2"></i>
            </a>
            <a
              href="#product"
              className="inline-flex items-center justify-center px-10 py-3.5 border border-white/40 text-white rounded-full font-medium text-sm whitespace-nowrap cursor-pointer transition-all duration-300 hover:bg-white/10 font-body"
            >
              더 알아보기
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}