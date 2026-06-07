import { useState, useEffect, useCallback, useRef } from 'react';

interface Review {
  id: number;
  name: string;
  tag: string;
  title: string;
  text: string;
  rating: number;
  imageUrl: string;
}

const reviews: Review[] = [
  {
    id: 1,
    name: '김지원',
    tag: '30대 직장인 · 3개월째 사용 중',
    title: '퇴근 후 나만의 작은 사치가 생겼어요',
    text: '매일 밤 샤워 후 손목에 한 방울 떨어뜨리고 천천히 호흡하는 시간이 제 하루의 하이라이트가 되었어요. 인공적인 향이 아니라 부담스럽지 않고, 침실에 들어서면 은은하게 퍼지는 잔향이 너무 좋아요. 친구들 선물로도 하나씩 돌렸는데 다들 만족해 하더라고요.',
    rating: 5,
    imageUrl: 'https://readdy.ai/api/search-image?query=Soft%20warm%20portrait%20of%20Korean%20woman%20in%20her%20thirties%20with%20natural%20minimal%20makeup%2C%20sitting%20in%20cozy%20dimly%20lit%20bedroom%20with%20linen%20fabric%20and%20candlelight%2C%20ivory%20and%20beige%20tones%2C%20calm%20and%20elegant%20lifestyle%20portrait%20photography%20with%20soft%20bokeh%20background&width=400&height=400&seq=slowel-review-1&orientation=squarish',
  },
  {
    id: 2,
    name: '박서연',
    tag: '20대 마케터 · 첫 구매',
    title: '향수 대신 선택한 첫 아로마 오일, 완전 만족해요',
    text: '원래 향수를 좋아하는데 집에서 편하게 쓰기엔 조금 부담스러웠거든요. SLOWÉL은 딱 그 중간을 찾아준 느낌이에요. 베르가못 향이 은은하게 퍼지면서 공간이 확 달라져요. 디퓨저에 몇 방울 넣어두면 퇴근하고 집에 들어왔을 때 기분이 확 풀려요.',
    rating: 5,
    imageUrl: 'https://readdy.ai/api/search-image?query=Gentle%20portrait%20of%20young%20Korean%20woman%20in%20her%20twenties%20with%20fresh%20natural%20look%2C%20warm%20lighting%20in%20minimalist%20apartment%2C%20holding%20a%20small%20glass%20bottle%2C%20soft%20cream%20and%20sage%20green%20color%20palette%2C%20editorial%20wellness%20photography%20with%20dreamy%20atmosphere&width=400&height=400&seq=slowel-review-2&orientation=squarish',
  },
  {
    id: 3,
    name: '이하은',
    tag: '30대 프리랜서 · 6개월째 사용 중',
    title: '요가할 때 빠질 수 없는 루틴이 되었어요',
    text: '아침 요가 시간에 SLOWÉL을 디퓨저에 뿌리고 시작하는 게 벌써 6개월째예요. 집중도가 확실히 달라져요. 라벤더 향이 특히 좋아서 저녁에 명상할 때도 사용하는데, 마음이 차분해지는 게 느껴져요. 자연 원료라 그런지 두통도 없고 오래 써도 질리지 않아요.',
    rating: 5,
    imageUrl: 'https://readdy.ai/api/search-image?query=Serene%20portrait%20of%20Korean%20woman%20in%20her%20thirties%20in%20yoga%20or%20meditation%20setting%2C%20soft%20morning%20light%20through%20sheer%20curtains%2C%20warm%20beige%20and%20ivory%20interior%2C%20peaceful%20expression%2C%20calm%20wellness%20lifestyle%20portrait%20with%20minimal%20and%20clean%20aesthetic&width=400&height=400&seq=slowel-review-3&orientation=squarish',
  },
  {
    id: 4,
    name: '최민지',
    tag: '30대 회사원 · 재구매 고객',
    title: '잠들기 전 10분, 하루 중 가장 소중한 시간',
    text: '불면증은 아니었지만 잠들기까지 생각이 많아지는 게 항상 고민이었어요. SLOWÉL 사용하고 나서는 베개 옆에 한 방울 떨어뜨리고 천천히 숨 고르다 보면 어느새 잠들어 있어요. 강요된 수면이 아니라 자연스럽게 졸음이 오는 느낌이라 더 좋아요. 두 번째 구매할 때는 엄마도 사드렸어요.',
    rating: 5,
    imageUrl: 'https://readdy.ai/api/search-image?query=Warm%20cozy%20portrait%20of%20Korean%20woman%20in%20her%20thirties%20wearing%20soft%20loungewear%2C%20sitting%20on%20bed%20with%20warm%20bedside%20lamp%20glow%2C%20soft%20linen%20textures%2C%20ivory%20and%20soft%20brown%20tones%2C%20intimate%20evening%20atmosphere%20with%20calm%20and%20comforting%20mood&width=400&height=400&seq=slowel-review-4&orientation=squarish',
  },
  {
    id: 5,
    name: '정다은',
    tag: '20대 대학원생 · 선물로 받은 후 구매',
    title: '친구에게 선물 받고 바로 정주행 했어요',
    text: '생일 선물로 받았는데 포장부터 너무 고급스러워서 언박싱하는 순간부터 기분이 좋았어요. 처음엔 그냥 향 좋은 오일이겠거니 했는데 막상 써보니 완전 달라요. 도서관에서 하루 종일 공부하고 지친 날에도 집에 와서 이 향 맡으면 긴장이 풀려요. 이번엔 제가 다른 친구 생일 선물로 주문했어요.',
    rating: 5,
    imageUrl: 'https://readdy.ai/api/search-image?query=Soft%20portrait%20of%20young%20Korean%20woman%20in%20her%20twenties%20in%20cozy%20reading%20nook%20with%20warm%20blanket%20and%20tea%2C%20soft%20natural%20light%2C%20ivory%20and%20cream%20color%20palette%2C%20intellectual%20yet%20warm%20atmosphere%2C%20lifestyle%20portrait%20with%20candid%20gentle%20smile&width=400&height=400&seq=slowel-review-5&orientation=squarish',
  },
  {
    id: 6,
    name: '한소희',
    tag: '30대 디자이너 · 1년째 애정',
    title: '일 년 째 매일 밤 저를 돌보는 루틴이에요',
    text: '디자인 일을 하다 보니 감각적으로 피로해지는 날이 많아요. SLOWÉL은 그런 날의 저를 가장 잘 이해해주는 제품이에요. 향이 과하지 않고 우아해서 작업실에서도 부담 없이 써요. 유리병 디자인도 너무 예뻐서 화장대 위에 그냥 두는 것만으로도 인테리어가 살아나요. 앞으로도 쭉 함께할 거예요.',
    rating: 5,
    imageUrl: 'https://readdy.ai/api/search-image?query=Elegant%20portrait%20of%20Korean%20woman%20in%20her%20thirties%20with%20artistic%20sensibility%2C%20sitting%20at%20minimalist%20desk%20with%20warm%20lamp%20light%2C%20surrounded%20by%20design%20materials%2C%20soft%20olive%20and%20beige%20tones%2C%20creative%20workspace%20atmosphere%20with%20calm%20and%20sophisticated%20mood&width=400&height=400&seq=slowel-review-6&orientation=squarish',
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <i
          key={star}
          className={`text-sm ${
            star <= rating
              ? 'ri-star-fill text-accent-500'
              : 'ri-star-line text-foreground-300'
          }`}
        ></i>
      ))}
    </div>
  );
}

function getCardsPerView(): number {
  if (typeof window === 'undefined') return 3;
  const w = window.innerWidth;
  if (w >= 1024) return 3;
  if (w >= 640) return 2;
  return 1;
}

export default function ReviewSection() {
  const [expanded, setExpanded] = useState<number | null>(null);
  const [cardsPerView, setCardsPerView] = useState(3);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const autoTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const slides = Math.ceil(reviews.length / cardsPerView);

  const groupedReviews = Array.from({ length: slides }, (_, i) =>
    reviews.slice(i * cardsPerView, i * cardsPerView + cardsPerView)
  );

  useEffect(() => {
    const handleResize = () => {
      const cpv = getCardsPerView();
      setCardsPerView(cpv);
      setCurrentSlide(0);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const startAutoPlay = useCallback(() => {
    if (autoTimerRef.current) clearInterval(autoTimerRef.current);
    autoTimerRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides);
    }, 4500);
  }, [slides]);

  useEffect(() => {
    if (slides <= 1) return;
    if (!isPaused) {
      startAutoPlay();
    }
    return () => {
      if (autoTimerRef.current) clearInterval(autoTimerRef.current);
    };
  }, [isPaused, slides, startAutoPlay]);

  const goToSlide = (index: number) => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentSlide(index);
    setTimeout(() => setIsTransitioning(false), 550);
  };

  const goToPrev = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentSlide((prev) => (prev === 0 ? slides - 1 : prev - 1));
    setTimeout(() => setIsTransitioning(false), 550);
  };

  const goToNext = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentSlide((prev) => (prev + 1) % slides);
    setTimeout(() => setIsTransitioning(false), 550);
  };

  const toggleExpand = (id: number) => {
    setExpanded(expanded === id ? null : id);
  };

  return (
    <section id="reviews" className="py-16 md:py-24 bg-background-100">
      <div className="section-container">
        <div className="text-center mb-10 md:mb-14">
          <p className="text-primary-500 text-xs md:text-sm tracking-[0.2em] uppercase mb-3 font-body">
            Real Experience
          </p>
          <h2 className="text-2xl md:text-4xl font-heading font-semibold text-foreground-900 mb-4">
            SLOWÉL을 경험한 분들의 이야기
          </h2>
          <p className="text-foreground-500 text-sm md:text-base max-w-xl mx-auto leading-relaxed">
            천천히 흐르는 고급스러운 쉼을 일상에 들인 분들의 진솔한 후기입니다
          </p>
        </div>

        <div
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {slides > 1 && (
            <>
              <button
                onClick={goToPrev}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-3 md:-translate-x-5 z-10 w-9 h-9 md:w-10 md:h-10 rounded-full bg-background-50 border border-background-300/60 flex items-center justify-center cursor-pointer transition-all duration-300 hover:bg-background-200/70 hover:border-foreground-300"
                aria-label="이전 리뷰"
              >
                <i className="ri-arrow-left-s-line text-lg text-foreground-700"></i>
              </button>
              <button
                onClick={goToNext}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-3 md:translate-x-5 z-10 w-9 h-9 md:w-10 md:h-10 rounded-full bg-background-50 border border-background-300/60 flex items-center justify-center cursor-pointer transition-all duration-300 hover:bg-background-200/70 hover:border-foreground-300"
                aria-label="다음 리뷰"
              >
                <i className="ri-arrow-right-s-line text-lg text-foreground-700"></i>
              </button>
            </>
          )}

          <div className="overflow-hidden px-2 md:px-4">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {groupedReviews.map((group, slideIndex) => (
                <div
                  key={slideIndex}
                  className="w-full flex-shrink-0"
                  style={{
                    display: 'grid',
                    gridTemplateColumns: `repeat(${cardsPerView}, minmax(0, 1fr))`,
                    gap: cardsPerView >= 3 ? '1.5rem' : '1.25rem',
                  }}
                >
                  {group.map((review) => {
                    const isExpanded = expanded === review.id;
                    const textLimit = 120;
                    const shouldTruncate = review.text.length > textLimit;
                    const displayText =
                      shouldTruncate && !isExpanded
                        ? review.text.slice(0, textLimit) + '...'
                        : review.text;

                    return (
                      <div
                        key={review.id}
                        className="bg-background-50 rounded-lg p-5 md:p-6 flex flex-col transition-all duration-300 hover:bg-background-50/80 min-h-0"
                      >
                        <div className="flex items-center gap-3 mb-4">
                          <div className="w-11 h-11 rounded-full overflow-hidden flex-shrink-0 bg-background-200">
                            <img
                              src={review.imageUrl}
                              alt={review.name}
                              className="w-full h-full object-cover object-top"
                              loading="lazy"
                            />
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-foreground-900 font-body">
                              {review.name}
                            </p>
                            <p className="text-xs text-foreground-400 font-body truncate">
                              {review.tag}
                            </p>
                          </div>
                        </div>

                        <StarRating rating={review.rating} />

                        <h4 className="text-base md:text-base font-heading font-medium text-foreground-900 mt-3 mb-2 leading-snug">
                          {review.title}
                        </h4>

                        <p className="text-sm md:text-sm text-foreground-600 leading-relaxed flex-1">
                          {displayText}
                          {shouldTruncate && !isExpanded && (
                            <button
                              onClick={() => toggleExpand(review.id)}
                              className="text-primary-500 hover:text-primary-600 ml-1 cursor-pointer whitespace-nowrap text-xs"
                            >
                              더 보기
                            </button>
                          )}
                        </p>

                        {shouldTruncate && isExpanded && (
                          <button
                            onClick={() => toggleExpand(review.id)}
                            className="text-primary-500 hover:text-primary-600 cursor-pointer text-xs mt-1 self-start"
                          >
                            접기
                          </button>
                        )}

                        <div className="mt-4 pt-3 border-t border-background-200/70 flex items-center gap-2">
                          <div className="w-5 h-5 rounded-full bg-secondary-100 flex items-center justify-center">
                            <i className="ri-check-line text-[10px] text-secondary-600"></i>
                          </div>
                          <span className="text-xs text-foreground-400 font-body">
                            구매 인증 리뷰
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          {slides > 1 && (
            <div className="flex items-center justify-center gap-2 mt-6 md:mt-8">
              {Array.from({ length: slides }, (_, i) => (
                <button
                  key={i}
                  onClick={() => goToSlide(i)}
                  className={`rounded-full transition-all duration-400 cursor-pointer ${
                    i === currentSlide
                      ? 'w-6 h-2 bg-primary-500'
                      : 'w-2 h-2 bg-foreground-300 hover:bg-foreground-400'
                  }`}
                  aria-label={`${i + 1}번째 슬라이드로 이동`}
                />
              ))}
            </div>
          )}
        </div>

        <div className="text-center mt-10 md:mt-14">
          <div className="inline-flex flex-wrap items-center justify-center gap-3 md:gap-4 text-foreground-500 text-sm font-body">
            <div className="flex items-center gap-1.5">
              <span className="text-lg md:text-xl font-heading font-semibold text-foreground-900">
                4.9
              </span>
              <span className="text-xs">/ 5.0</span>
            </div>
            <div className="w-px h-5 bg-foreground-200"></div>
            <div className="flex items-center gap-0.5">
              {[1, 2, 3, 4, 5].map((star) => (
                <i
                  key={star}
                  className="ri-star-fill text-base text-accent-500"
                ></i>
              ))}
            </div>
            <div className="w-px h-5 bg-foreground-200"></div>
            <span className="text-xs md:text-sm">
              총 <strong className="text-foreground-800 font-medium">127</strong>개의 리뷰
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}