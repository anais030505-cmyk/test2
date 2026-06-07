export default function EmpathySection() {
  return (
    <section id="brand" className="py-16 md:py-24 bg-background-50">
      <div className="section-container">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-primary-500 text-xs md:text-sm tracking-[0.2em] uppercase mb-4 font-body">
            Your Evening Ritual
          </p>
          <h2 className="text-2xl md:text-4xl font-heading font-semibold text-foreground-900 mb-6 leading-tight">
            쉬고 싶은데, 마음이 쉽게 꺼지지 않는 밤
          </h2>
          <p className="text-foreground-600 text-base md:text-base leading-relaxed mb-5">
            하루는 빠르게 지나가지만, 마음은 쉽게 쉬지 못합니다.
            퇴근 후에도 머릿속은 계속 켜져 있고, 스마트폰 화면은 밤까지 이어집니다.
            SLOWÉL은 그런 하루의 끝에서 당신이 다시 자신에게 돌아오도록 돕는 감각적인 리추얼입니다.
          </p>
          <p className="text-foreground-600 text-base md:text-base leading-relaxed mb-10">
            하루 종일 애쓴 나에게도 제대로 된 마침표가 필요합니다.
            좋은 향 하나로 공간의 공기와 마음의 결이 달라질 수 있습니다.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: 'ri-moon-line',
                title: '지친 하루의 끝',
                desc: '몸은 집에 돌아왔지만 마음은 여전히 바쁘게 움직이는 당신을 위한 작은 리추얼',
              },
              {
                icon: 'ri-drop-line',
                title: '한 방울의 변화',
                desc: '손목에 떨어진 한 방울이 공간과 감정을 부드럽게 바꾸는 경험',
              },
              {
                icon: 'ri-plant-line',
                title: '자연의 위로',
                desc: '인공적인 향보다 자연스럽고 깊은 향으로 나를 정돈하는 시간',
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-background-100 rounded-lg p-6 md:p-8 text-center transition-all duration-300 hover:bg-background-200/70"
              >
                <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center text-primary-500">
                  <i className={`${item.icon} text-3xl`}></i>
                </div>
                <h4 className="text-base md:text-lg font-heading font-medium text-foreground-900 mb-2">
                  {item.title}
                </h4>
                <p className="text-foreground-500 text-sm md:text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}