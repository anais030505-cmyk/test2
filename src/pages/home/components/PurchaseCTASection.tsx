export default function PurchaseCTASection() {
  const targetAudience = [
    '퇴근 후 나만의 휴식 루틴이 필요한 분',
    '인공적인 향보다 자연스러운 향을 선호하는 분',
    '고급스러운 셀프케어 제품을 찾는 분',
    '잠들기 전 차분한 분위기를 만들고 싶은 분',
    '스파, 요가, 명상, 독서 시간을 좋아하는 분',
    '소중한 사람에게 감각적인 선물을 하고 싶은 분',
  ];

  const reasons = [
    '처음 사용하는 분도 쉽게 시작할 수 있는 아로마 루틴입니다.',
    '강한 향이 부담스러운 분께도 자연스러운 향 경험을 제안합니다.',
    '작은 공간에서도 충분히 분위기를 바꿀 수 있습니다.',
    '나를 위한 선물로도, 소중한 사람을 위한 선물로도 좋습니다.',
  ];

  return (
    <section id="cta" className="py-16 md:py-24 bg-background-100">
      <div className="section-container">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-primary-500 text-xs md:text-sm tracking-[0.2em] uppercase mb-3 font-body">
              For You
            </p>
            <h2 className="text-2xl md:text-4xl font-heading font-semibold text-foreground-900 mb-4">
              이런 분께 추천합니다
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4 mb-12">
            {targetAudience.map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-3 bg-background-50 rounded-lg px-5 py-4"
              >
                <div className="w-8 h-8 rounded-full bg-accent-100 flex items-center justify-center flex-shrink-0">
                  <i className="ri-check-line text-accent-600 text-sm"></i>
                </div>
                <span className="text-foreground-700 text-base font-body">{item}</span>
              </div>
            ))}
          </div>

          <div className="bg-primary-500 rounded-lg p-8 md:p-12 text-center">
            <h3 className="text-xl md:text-2xl font-heading font-medium text-white mb-4">
              지금 SLOWÉL을 선택해야 하는 이유
            </h3>
            <p className="text-white/80 text-sm md:text-base leading-relaxed mb-8 max-w-2xl mx-auto font-body">
              당신에게 필요한 건 더 많은 자극이 아니라, 하루를 부드럽게 닫아주는 작은 루틴일지도 모릅니다.
              SLOWÉL은 복잡한 준비 없이 시작할 수 있습니다. 한 방울의 향, 낮아진 조도, 천천히 쉬는 호흡.
              그것만으로도 하루의 분위기는 충분히 달라질 수 있습니다.
            </p>

            <div className="flex flex-wrap justify-center gap-4 mb-8">
              {reasons.map((reason, i) => (
                <span
                  key={i}
                  className="text-white/70 text-sm md:text-sm bg-white/10 rounded-full px-4 py-2 font-body"
                >
                  {reason}
                </span>
              ))}
            </div>

            <a
              href="#"
              className="inline-flex items-center justify-center px-10 py-3.5 bg-white text-primary-600 rounded-full font-medium text-sm whitespace-nowrap cursor-pointer transition-all duration-300 hover:bg-white/90 font-body"
            >
              나만의 릴렉스 루틴 시작하기
              <i className="ri-arrow-right-line ml-2"></i>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}