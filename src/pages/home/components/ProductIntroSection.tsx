export default function ProductIntroSection() {
  return (
    <section id="product" className="py-16 md:py-24 bg-background-100">
      <div className="section-container">
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
          <div className="w-full lg:w-1/2">
            <div className="relative">
              <div
                className="w-full aspect-[4/5] rounded-lg overflow-hidden bg-cover bg-center"
                style={{
                  backgroundImage:
                    'url(https://storage.readdy-site.link/project_files/e9871b65-571a-4a9e-a5e5-bf0525e9c9ae/deff8f8b-6c4f-4e5b-bd6c-995265d96b67_1.png)',
                }}
              />
              <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                <span className="bg-white/80 backdrop-blur-sm text-foreground-800 text-xs px-3 py-1.5 rounded-full font-body">
                  100% Pure
                </span>
                <span className="bg-white/80 backdrop-blur-sm text-foreground-800 text-xs px-3 py-1.5 rounded-full font-body">
                  Natural
                </span>
                <span className="bg-white/80 backdrop-blur-sm text-foreground-800 text-xs px-3 py-1.5 rounded-full font-body">
                  Premium
                </span>
              </div>
            </div>
          </div>

          <div className="w-full lg:w-1/2">
            <p className="text-primary-500 text-xs md:text-sm tracking-[0.2em] uppercase mb-3 font-body">
              Our Product
            </p>
            <h2 className="text-2xl md:text-4xl font-heading font-semibold text-foreground-900 mb-5 leading-tight">
              자연이 품어온 순수한 향
            </h2>
            <p className="text-foreground-600 text-base md:text-base leading-relaxed mb-4">
              SLOWÉL은 인공 합성 향료를 배제하고, 식물 본연의 향을 담아낸 프리미엄 천연 에센셜 오일입니다.
              라벤더, 베르가못, 허브, 우디 계열 식물 원료가 가진 고유의 향을 섬세하게 조합하여,
              하루의 긴장을 천천히 내려놓는 우아한 릴렉스 루틴을 제안합니다.
            </p>
            <p className="text-foreground-600 text-base md:text-base leading-relaxed mb-6">
              화학적으로 만들어낸 강한 향이 아니라,
              자연이 오랜 시간 품어온 향의 결을 한 방울에 담았습니다.
              작은 사용만으로도 공간의 분위기와 하루의 마무리가 달라집니다.
            </p>

            <div className="bg-primary-500/5 border border-primary-200/40 rounded-lg p-5 md:p-6">
              <p className="text-foreground-800 text-sm leading-relaxed">
                <span className="font-medium text-primary-600">
                  &ldquo;좋은 향&rdquo;을 넘어,
                </span>
                <br />
                하루의 긴장을 내려놓고 나를 정돈하는 감각적인 리추얼을 제공합니다.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}