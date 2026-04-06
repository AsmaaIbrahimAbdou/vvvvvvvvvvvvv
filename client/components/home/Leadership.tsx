const leaders = [
  {
    id: 1,
    name: "أ/ محمد مهران",
    title: "النائب / العضو المنتدب، الرئيس التنفيذي",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=600&fit=crop",
  },
  {
    id: 2,
    name: "أ/ محمد عبد العزيز",
    title: "رئيس قطاع الفروع الخارجية",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&h=600&fit=crop",
  },
];

export default function Leadership() {
  return (
    <section className="py-16 md:py-24 bg-navy-light">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-navy-dark mb-4">
            رسالة القيادة التنفيذية
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            نلتزم برؤية استراتيجية واضحة تعزز مكانتنا في السوق الكويتي
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto mb-12">
          {leaders.map((leader) => (
            <div key={leader.id} className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="h-64 overflow-hidden bg-gray-200">
                <img
                  src={leader.image}
                  alt={leader.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-navy-dark mb-1">
                  {leader.name}
                </h3>
                <p className="text-sm text-red-primary font-semibold mb-4">
                  {leader.title}
                </p>
                <p className="text-gray-600 text-sm leading-relaxed">
                  نلتزم في مصر للتأمين بتقديم حلول تأمينية موثوقة تواكب تطلعات عملائنا داخل دولة الكويت، مع الحفاظ على أعلى معايير المهنية والاستدامة.
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white p-8 rounded-lg shadow-md max-w-2xl mx-auto">
          <p className="text-gray-700 text-lg leading-relaxed">
            يمثل فرع الكويت امتداداً لاستراتيجيتنا التوسعية، ونعمل على تقديم خدمات تأمينية متكاملة تلبي احتياجات الجالية المصرية والسوق الكويتي بكفاءة واحترافية.
          </p>
        </div>
      </div>
    </section>
  );
}
