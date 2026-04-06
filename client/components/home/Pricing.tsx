import { Check } from "lucide-react";

interface PricingPlan {
  id: number;
  name: string;
  description: string;
  price: string;
  period: string;
  features: string[];
  popular?: boolean;
}

const pricingPlans: PricingPlan[] = [
  {
    id: 1,
    name: "الخطة الأساسية",
    description: "للحماية الأساسية والضرورية",
    price: "15",
    period: "د.ك شهرياً",
    features: [
      "تغطية الضرر المادي",
      "خدمة طوارئ 24/7",
      "معالجة المطالبات",
      "دعم فني أساسي",
    ],
  },
  {
    id: 2,
    name: "الخطة المتوسطة",
    description: "التغطية الشاملة مع مزايا إضافية",
    price: "35",
    period: "د.ك شهرياً",
    features: [
      "تغطية الضرر المادي والشامل",
      "خدمة طوارئ 24/7",
      "معالجة فورية للمطالبات",
      "دعم فني متقدم",
      "تغطية الزجاج والإطارات",
      "خدمة سيارة بديلة",
    ],
    popular: true,
  },
  {
    id: 3,
    name: "الخطة المميزة",
    description: "الحماية الكاملة مع كل المزايا",
    price: "55",
    period: "د.ك شهرياً",
    features: [
      "تغطية شاملة جداً",
      "خدمة طوارئ فورية 24/7",
      "معالجة أولوية للمطالبات",
      "دعم فني VIP مخصص",
      "تغطية شاملة الزجاج والإطارات",
      "سيارة بديلة مجانية",
      "تأمين إضافي على المحتويات",
      "ضمان على قطع الغيار",
    ],
  },
];

export default function Pricing() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-navy-dark mb-4">
            خطط التسعير
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            اختر الخطة المناسبة لاحتياجاتك وتمتع بأفضل التغطية التأمينية
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pricingPlans.map((plan) => (
            <div
              key={plan.id}
              className={`relative rounded-xl overflow-hidden transition transform hover:-translate-y-2 hover:shadow-2xl ${
                plan.popular
                  ? "md:scale-105 border-2 border-red-primary shadow-xl"
                  : "border border-gray-200 shadow-lg"
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute top-0 left-0 right-0 bg-red-primary text-white text-center py-2 font-bold">
                  الأكثر شهرة
                </div>
              )}

              <div className={`p-8 ${plan.popular ? "pt-16" : ""}`}>
                {/* Plan Header */}
                <h3 className="text-2xl font-bold text-navy-dark mb-2">
                  {plan.name}
                </h3>
                <p className="text-gray-600 text-sm mb-6">{plan.description}</p>

                {/* Price */}
                <div className="mb-6">
                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl font-bold text-red-primary">
                      {plan.price}
                    </span>
                    <span className="text-gray-600">{plan.period}</span>
                  </div>
                </div>

                {/* CTA Button */}
                <button
                  className={`w-full py-3 px-4 rounded-lg font-bold transition mb-8 ${
                    plan.popular
                      ? "bg-red-primary text-white hover:opacity-90"
                      : "bg-gray-100 text-navy-dark hover:bg-gray-200"
                  }`}
                >
                  اختر هذه الخطة
                </button>

                {/* Features List */}
                <div className="space-y-4">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="flex-shrink-0 mt-1">
                        <Check
                          size={20}
                          className="text-red-primary font-bold"
                        />
                      </div>
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 bg-navy-light p-8 rounded-lg text-center max-w-3xl mx-auto">
          <h3 className="text-xl font-bold text-navy-dark mb-4">
            لا تجد الخطة المناسبة؟
          </h3>
          <p className="text-gray-700 mb-6">
            يمكننا تخصيص خطة خاصة تناسب احتياجاتك تماماً. تواصل معنا للحصول على عرض سعر مخصص
          </p>
          <button className="bg-red-primary text-white font-bold py-3 px-8 rounded-lg hover:opacity-90 transition">
            طلب عرض سعر مخصص
          </button>
        </div>
      </div>
    </section>
  );
}
