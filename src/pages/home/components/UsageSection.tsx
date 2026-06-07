export default function UsageSection() {
  const scenarios = [
    {
      icon: 'ri-home-smile-line',
      title: '퇴근 후',
      description:
        '외부의 소음과 긴장을 집 안까지 가져오지 않도록, 샤워 후 손목이나 디퓨저에 SLOWÉL을 더해보세요.',
    },
    {
      icon: 'ri-moon-foggy-line',
      title: '잠들기 전',
      description:
        '조도를 낮추고, 침실의 공기를 차분하게 바꿔보세요. 천천히 호흡하며 하루를 마무리하는 루틴에 잘 어울립니다.',
    },
    {
      icon: 'ri-leaf-line',
      title: '명상과 요가',
      description:
        '몸의 움직임과 호흡에 집중하는 시간, 자연의 향이 공간의 몰입감을 높여줍니다.',
    },
    {
      icon: 'ri-gift-line',
      title: '선물',
      description:
        '바쁜 일상 속에서도 나를 돌보고 싶은 사람에게, SLOWÉL은 부담스럽지 않지만 오래 기억되는 선물이 됩니다.',
    },
    {
      icon: 'ri-heart-line',
      title: '소중한 사람에게',
      description:
        '향은 말보다 오래 남습니다. &ldquo;잘 쉬었으면 좋겠다&rdquo;는 마음을 전하기 좋은 선물입니다.',
    },
    {
      icon: 'ri-cup-line',
      title: '독서와 휴식',
      description:
        '독서, 음악 감상, 차 한 잔의 시간에 SLOWÉL의 향을 더해 더욱 깊은 여유를 경험하세요.',
    },
  ];

  return (
    <section id="usage" className="py-16 md:py-24 bg-background-100">
      <div className="section-container">
        <div className="text-center mb-12 md:mb-16">
          <p className="text-primary-500 text-xs md:text-sm tracking-[0.2em] uppercase mb-3 font-body">
            When to Use
          </p>
          <h2 className="text-2xl md:text-4xl font-heading font-semibold text-foreground-900 mb-4">
            일상 속 SLOWÉL
          </h2>
          <p className="text-foreground-500 text-sm max-w-xl mx-auto font-body">
            언제 어디서나, 당신의 하루에 우아한 쉼을 더하는 방법
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {scenarios.map((item, i) => (
            <div
              key={i}
              className="bg-background-50 rounded-lg p-6 md:p-7 transition-all duration-300 hover:bg-background-50/80 group cursor-default"
            >
              <div className="w-10 h-10 rounded-full bg-accent-100 flex items-center justify-center mb-4 group-hover:bg-accent-200 transition-colors">
                <i className={`${item.icon} text-lg text-accent-600`}></i>
              </div>
              <h4 className="text-base font-heading font-medium text-foreground-900 mb-2">
                {item.title}
              </h4>
              <p className="text-foreground-500 text-sm md:text-sm leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}