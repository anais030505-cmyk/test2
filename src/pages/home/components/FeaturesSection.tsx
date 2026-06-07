export default function FeaturesSection() {
  const features = [
    {
      number: '01',
      title: 'Pure Botanical Origin',
      subtitle: '타협 없이 순수한 식물의 향',
      description:
        'SLOWÉL은 인공 합성 향료가 아닌, 식물에서 얻은 순수한 에센셜 오일을 지향합니다. 자연이 오랜 시간 품어온 향의 결을 한 방울에 담아, 깊고 깨끗한 향의 경험을 전합니다.',
      benefits: [
        '인공적인 향의 부담을 줄인 자연스러운 향 경험',
        '식물 원료 기반의 고급스러운 사용감',
        '나와 공간을 위한 깨끗한 선택',
      ],
      highlight:
        '화학 합성 향이 아닌, 자연이 수 세기 동안 품어온 순수한 생명력.',
    },
    {
      number: '02',
      title: 'Elegant Daily Ritual',
      subtitle: '하루를 닫는 가장 우아한 루틴',
      description:
        'SLOWÉL은 단순한 향 제품이 아닙니다. 조명을 낮추고, 손목에 오일을 떨어뜨리고, 천천히 호흡하며 하루의 속도를 낮추는 리추얼입니다. 향, 온기, 촉감, 공간의 분위기, 나에게 집중하는 감정까지 오감으로 경험하는 셀프케어의 시간을 완성합니다.',
      benefits: [
        '일상 속에서 쉽게 실천할 수 있는 휴식 루틴',
        '나를 돌보는 감각적인 라이프스타일 경험',
        '선물용으로도 설득력 있는 프리미엄 감성',
      ],
      highlight:
        '하루의 소음을 끄고, 온전히 나에게 몰입하는 시간.',
    },
    {
      number: '03',
      title: 'Sensory Relaxing Experience',
      subtitle: '향은 가장 빠르게 감정에 닿습니다',
      description:
        '향은 코의 후각 수용기를 통해 감정과 기억에 밀접한 영역으로 전달됩니다. SLOWÉL은 이러한 향의 감각적 특성에 주목해, 바쁜 일상 속 마음을 차분하게 정돈하는 릴렉스 루틴을 제안합니다.',
      benefits: [
        '디지털 피로가 쌓인 하루의 마무리에 적합',
        '잠들기 전 차분한 분위기 조성',
        '몸과 마음의 긴장을 낮추는 편안한 사용 경험',
      ],
      highlight:
        '지친 하루 끝, 마음에 건네는 가장 섬세한 휴식.',
    },
  ];

  return (
    <section id="features" className="py-16 md:py-24 bg-background-50">
      <div className="section-container">
        <div className="text-center mb-12 md:mb-16">
          <p className="text-primary-500 text-xs md:text-sm tracking-[0.2em] uppercase mb-3 font-body">
            Key Benefits
          </p>
          <h2 className="text-2xl md:text-4xl font-heading font-semibold text-foreground-900">
            SLOWÉL의 3가지 가치
          </h2>
        </div>

        <div className="flex flex-col gap-16 md:gap-20">
          {features.map((feature, index) => (
            <div
              key={feature.number}
              className={`flex flex-col ${
                index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
              } items-center gap-8 lg:gap-16`}
            >
              <div className="w-full lg:w-1/2">
                <div className="bg-background-100 rounded-lg p-8 md:p-10 lg:p-12 h-full flex flex-col justify-center">
                  <span className="text-5xl md:text-6xl font-heading font-light text-primary-200 mb-4">
                    {feature.number}
                  </span>
                  <h3 className="text-lg md:text-xl font-heading font-medium text-foreground-900 mb-1">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-foreground-500 mb-5 font-body">
                    {feature.subtitle}
                  </p>
                  <p className="text-foreground-600 text-base leading-relaxed mb-6">
                    {feature.description}
                  </p>
                  <ul className="space-y-2 mb-6">
                    {feature.benefits.map((benefit, bi) => (
                      <li
                        key={bi}
                        className="flex items-start gap-2 text-base text-foreground-700"
                      >
                        <i className="ri-check-line text-primary-500 mt-0.5 flex-shrink-0"></i>
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="border-l-2 border-primary-300 pl-4">
                    <p className="text-sm text-foreground-800 italic font-body">
                      {feature.highlight}
                    </p>
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-1/2">
                <div className="bg-background-200/50 rounded-lg aspect-[4/3] flex items-center justify-center overflow-hidden">
                  <div className="text-center p-8">
                    <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-accent-100 flex items-center justify-center">
                      {index === 0 && (
                        <i className="ri-plant-line text-3xl text-accent-600"></i>
                      )}
                      {index === 1 && (
                        <i className="ri-moon-clear-line text-3xl text-accent-600"></i>
                      )}
                      {index === 2 && (
                        <i className="ri-heart-pulse-line text-3xl text-accent-600"></i>
                      )}
                    </div>
                    <p className="text-foreground-500 text-sm leading-relaxed max-w-xs mx-auto">
                      {index === 0 &&
                        '식물 원료 본연의 향을 담았습니다. 원료의 순수함과 향의 깊이를 가장 중요하게 생각합니다.'}
                      {index === 1 &&
                        '복잡한 준비 없이 시작할 수 있는 우아한 셀프케어. 한 방울의 향으로 하루의 마무리가 달라집니다.'}
                      {index === 2 &&
                        '향, 촉감, 호흡, 공간의 분위기까지. 오감을 통해 나에게 집중하는 시간을 만들어줍니다.'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}