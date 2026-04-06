import { Shield, Award, TrendingUp, Users } from "lucide-react";

export default function CompanyStory() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-navy-dark mb-6">
              كيان تأميني عريق
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              تستند خدماتنا إلى خبرة ممتدة منذ عام 1934، حيث تعد شركة مصر للتأمين من أكبر وأقدم الكيانات التأمينية في المنطقة، بما يضمن الاستقرار المالي والثقة طويلة الأمد.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              يعمل فرع دولة الكويت منذ عام 1958، ويعد من أقدم الفروع الأجنبية في سوق التأمين الكويتي، مع التزام كامل بالقوانين واللوائح المنظمة للنشاط التأميني.
            </p>

            {/* Features Grid */}
            <div className="grid grid-cols-2 gap-6">
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0">
                  <Shield className="text-red-primary" size={28} />
                </div>
                <div>
                  <h3 className="font-bold text-navy-dark">الموثوقية</h3>
                  <p className="text-sm text-gray-600">حماية موثوقة وشاملة</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0">
                  <Award className="text-red-primary" size={28} />
                </div>
                <div>
                  <h3 className="font-bold text-navy-dark">الخبرة</h3>
                  <p className="text-sm text-gray-600">سنوات من الخدمة المميزة</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0">
                  <TrendingUp className="text-red-primary" size={28} />
                </div>
                <div>
                  <h3 className="font-bold text-navy-dark">النمو</h3>
                  <p className="text-sm text-gray-600">نمو مستمر وتطور دائم</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0">
                  <Users className="text-red-primary" size={28} />
                </div>
                <div>
                  <h3 className="font-bold text-navy-dark">العملاء</h3>
                  <p className="text-sm text-gray-600">ملايين العملاء الراضين</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=600&fit=crop"
                alt="Company"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-red-primary/20 to-transparent"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
