export default function TrustSection() {
  const trustItems = [
    {
      icon: 'ri-file-search-line',
      title: '원료의 투명성',
      description:
        'SLOWÉL은 원료의 출처와 성분 정보를 투명하게 보여주는 브랜드를 지향합니다. 프리미엄 에센셜 오일이 갖추어야 할 가장 중요한 기준은 아름다운 패키지가 아니라, 원료에 대한 정직함입니다.',
    },
    {
      icon: 'ri-test-tube-line',
      title: '섬세한 추출 방식',
      description:
        '식물의 향을 얻는 방식은 향의 깊이와 품질에 영향을 줍니다. SLOWÉL은 저온 압착, 수증기 증류 등 원료에 적합한 섬세한 추출 방식을 중요하게 생각합니다.',
    },
    {
      icon: 'ri-shield-check-line',
      title: '성분 정보 공개',
      description:
        '전성분, 원료 원산지, 추출 방식, 합성 향료 무첨가 여부 등 확인 가능한 정보를 시각적으로 투명하게 제시합니다.',
    },
    {
      icon: 'ri-scales-line',
      title: '브랜드 철학',
      description:
        'SLOWÉL은 빠른 소비가 아닌, 느린 회복을 제안합니다. 더 많이 채우기보다, 하루의 불필요한 소음을 덜어내는 브랜드입니다.',
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-background-50">
      <div className="section-container">
        <div className="text-center mb-12 md:mb-16">
          <p className="text-primary-500 text-xs md:text-sm tracking-[0.2em] uppercase mb-3 font-body">
            Trust & Transparency
          </p>
          <h2 className="text-2xl md:text-4xl font-heading font-semibold text-foreground-900 mb-4">
            SLOWÉL이 약속하는 것
          </h2>
          <p className="text-foreground-500 text-sm max-w-xl mx-auto font-body">
            빠른 자극보다 깊은 여운을, 강한 향보다 자연스러운 향의 결을, 화려한 말보다 원료의 정직함을 선택합니다.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-6">
          {trustItems.map((item, i) => (
            <div
              key={i}
              className="flex gap-4 md:gap-5 bg-background-100 rounded-lg p-6 md:p-7 transition-all duration-300 hover:bg-background-200/60"
            >
              <div className="w-12 h-12 rounded-full bg-primary-100 flex items-center justify-center flex-shrink-0">
                <i className={`${item.icon} text-xl text-primary-600`}></i>
              </div>
              <div>
                <h4 className="text-base font-heading font-medium text-foreground-900 mb-2">
                  {item.title}
                </h4>
                <p className="text-foreground-500 text-sm md:text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 max-w-3xl mx-auto">
          <div className="relative rounded-lg overflow-hidden">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage:
                  'url(https://storage.readdy-site.link/project_files/e9871b65-571a-4a9e-a5e5-bf0525e9c9ae/0aa34e33-129f-40e8-8b90-697655914a4a_3.png)',
              }}
            />
            <div className="absolute inset-0 bg-black/40" />
            <div className="relative z-10 p-8 md:p-12 text-center">
              <p className="text-white/90 text-sm md:text-base leading-relaxed max-w-2xl mx-auto italic font-body">
                &ldquo;SLOWÉL은 나를 아끼는 사람들이 선택하는 가장 조용하고 우아한 릴렉스 루틴입니다.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}