export default function HeroSection() {
  return (
    <section className="relative h-screen min-h-[600px] md:min-h-[700px] w-full overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            'url(https://static.readdy.ai/image/53d91c25cf69878cff5dc4dff9406378/d446ebcbfb6cae7e7ab50776aeb8f5fe.png)',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/25 to-black/50" />

      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
        <p className="text-white/60 text-sm md:text-sm tracking-[0.3em] uppercase mb-4 md:mb-6 font-body">
          Premium Natural Essential Oil
        </p>
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-semibold text-white mb-3 md:mb-4 leading-tight">
          SLOWÉL
        </h1>
        <h2 className="text-xl md:text-2xl lg:text-3xl font-heading text-white/90 font-light italic mb-5 md:mb-8">
          천천히 흐르는 고급스러운 쉼
        </h2>
        <p className="text-white/70 text-base md:text-base max-w-lg leading-relaxed mb-8 md:mb-10 font-body">
          바쁜 하루를 지나온 당신에게,
          <br className="hidden md:block" />
          식물의 순수한 향과 우아한 리추얼로 완성하는 깊은 릴렉스의 시간.
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <a href="#product" className="btn-outline-light">
            SLOWÉL 경험하기
          </a>
          <a
            href="#features"
            className="inline-flex items-center justify-center px-8 py-3 bg-white/15 backdrop-blur-sm text-white rounded-md font-medium text-sm whitespace-nowrap cursor-pointer transition-all duration-300 hover:bg-white/25 border border-white/20"
          >
            더 알아보기
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <a
          href="#brand"
          className="flex flex-col items-center gap-2 text-white/50 hover:text-white/80 transition-colors duration-300 cursor-pointer"
        >
          <span className="text-xs tracking-widest uppercase font-body">Scroll</span>
          <i className="ri-arrow-down-line text-lg animate-bounce"></i>
        </a>
      </div>
    </section>
  );
}