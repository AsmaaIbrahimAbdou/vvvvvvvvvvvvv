import { MapPin, Star, Zap, Target } from "lucide-react";

export default function KuwaitMarket() {
  return (
    <section className="py-16 md:py-24 bg-navy-light">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-navy-dark mb-4">
            خبرة ممتدة في السوق الكويتي
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            يعمل فرع دولة الكويت منذ عام 1958، ويعد من أقدم الفروع الأجنبية في سوق التأمين الكويتي
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
            <div className="flex items-center justify-center w-12 h-12 bg-red-primary rounded-lg mb-4">
              <MapPin className="text-white" size={24} />
            </div>
            <h3 className="text-lg font-bold text-navy-dark mb-2">الحضور الكويتي</h3>
            <p className="text-gray-600 text-sm">
              فروع متعددة في جميع أنحاء الكويت لخدمتك بقرب
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
            <div className="flex items-center justify-center w-12 h-12 bg-red-primary rounded-lg mb-4">
              <Star className="text-white" size={24} />
            </div>
            <h3 className="text-lg font-bold text-navy-dark mb-2">الجودة والمصداقية</h3>
            <p className="text-gray-600 text-sm">
              شهادات تقدير وجوائز من الجهات الحكومية
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
            <div className="flex items-center justify-center w-12 h-12 bg-red-primary rounded-lg mb-4">
              <Zap className="text-white" size={24} />
            </div>
            <h3 className="text-lg font-bold text-navy-dark mb-2">الخدمات السريعة</h3>
            <p className="text-gray-600 text-sm">
              معالجة سريعة للطلبات والمطالبات على مدار الساعة
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
            <div className="flex items-center justify-center w-12 h-12 bg-red-primary rounded-lg mb-4">
              <Target className="text-white" size={24} />
            </div>
            <h3 className="text-lg font-bold text-navy-dark mb-2">الالتزام بالعملاء</h3>
            <p className="text-gray-600 text-sm">
              فريق متخصص مكرس لتحقيق رضا العملاء الكامل
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
