import { Building2 } from "lucide-react";

const partners = [
  "شركة سعود العوجان وإخوانه",
  "شركة الخنينى للتجارة العامة",
  "شركة الأشغال والبناء",
  "شركة الخليج للملاحة",
  "شركة الكاظمي الدولية للتجارة",
  "مصنع القطامي للمواد العازلة",
];

export default function Partners() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-navy-dark mb-4">
            شركاء النجاح في دولة الكويت
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            تعتز شركة مصر للتأمين – فرع الكويت بشراكاتها الاستراتيجية مع نخبة من كبرى الشركات في مختلف القطاعات
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto mb-12">
          {partners.map((partner, idx) => (
            <div
              key={idx}
              className="flex items-start gap-4 p-6 bg-navy-light rounded-lg hover:shadow-md transition"
            >
              <div className="flex-shrink-0 mt-1">
                <Building2 className="text-red-primary" size={24} />
              </div>
              <div>
                <h3 className="font-bold text-navy-dark">{partner}</h3>
                <p className="text-sm text-gray-600 mt-1">شريك استراتيجي</p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-red-primary/10 to-red-primary/5 p-8 rounded-lg text-center">
          <p className="text-gray-700 text-lg">
            وتستمر الشركة في تعزيز علاقاتها الاستراتيجية مع شركائها بما يدعم النمو المستدام ويعزز الثقة المتبادلة في السوق الكويتي.
          </p>
        </div>
      </div>
    </section>
  );
}
