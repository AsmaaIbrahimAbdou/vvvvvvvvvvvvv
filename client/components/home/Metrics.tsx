import { useEffect, useState } from "react";

interface Metric {
  id: number;
  label: string;
  value: number;
  suffix: string;
  description: string;
}

const metrics: Metric[] = [
  {
    id: 1,
    label: "حجم الاستثمارات",
    value: 104,
    suffix: "مليار ج.م (2.2 مليار $)",
    description: "استثمارات قوية ومستقرة",
  },
  {
    id: 2,
    label: "إجمالي الأصول",
    value: 113,
    suffix: "مليار ج.م (2.4 مليار $)",
    description: "أصول متنوعة وآمنة",
  },
  {
    id: 3,
    label: "إجمالي الأقساط",
    value: 22,
    suffix: "مليار ج.م (466 مليون $)",
    description: "ثقة العملاء في خدماتنا",
  },
  {
    id: 4,
    label: "التعويضات المسددة",
    value: 8,
    suffix: "مليار ج.م (176 مليون $)",
    description: "التزام بسداد التعويضات",
  },
];

function AnimatedCounter({ value }: { value: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const increment = value / 50;
    const interval = setInterval(() => {
      start += increment;
      if (start >= value) {
        setCount(value);
        clearInterval(interval);
      } else {
        setCount(Math.floor(start));
      }
    }, 30);

    return () => clearInterval(interval);
  }, [value]);

  return <span>{count}</span>;
}

export default function Metrics() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-r from-navy-dark to-navy-dark/90 text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            أرقام تعكس الريادة
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto">
            إنجازاتنا وقوتنا المالية تعكس ريادتنا في قطاع التأمين
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {metrics.map((metric) => (
            <div key={metric.id} className="text-center">
              <div className="text-5xl md:text-6xl font-bold mb-2 text-red-primary">
                <AnimatedCounter value={metric.value} />
              </div>
              <div className="text-lg text-gray-200 mb-3">{metric.suffix}</div>
              <h3 className="text-xl font-bold mb-2">{metric.label}</h3>
              <p className="text-sm text-gray-400">{metric.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
