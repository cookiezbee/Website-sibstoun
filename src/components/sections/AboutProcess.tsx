import { ProcessCard, type ProcessStep } from '../ui/ProcessCard'

const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '1',
    title: 'Замер и выбор образцов',
    description:
      'Приезжаем с каталогами и образцами, помогаем выбрать лучший материал под ваш интерьер.',
  },
  {
    number: '1',
    title: 'Замер и выбор образцов',
    description:
      'Приезжаем с каталогами и образцами, помогаем выбрать лучший материал под ваш интерьер.',
  },
  {
    number: '1',
    title: 'Замер и выбор образцов',
    description:
      'Приезжаем с каталогами и образцами, помогаем выбрать лучший материал под ваш интерьер.',
  },
  {
    number: '1',
    title: 'Замер и выбор образцов',
    description:
      'Приезжаем с каталогами и образцами, помогаем выбрать лучший материал под вашинтерьер.',
  },
]

export function AboutProcess() {
  return (
    <section className="w-full bg-bg-section py-xxl">
      <div className="max-w-full mx-auto px-xxl">
        <h2 className="text-h2 font-bold text-text-main mb-xl">Наш процесс</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-xl pb-m">
          {PROCESS_STEPS.map((step, index) => (
            <ProcessCard key={`process-step-${index}`} step={step} />
          ))}
        </div>
      </div>
    </section>
  )
}
