import { Link } from "react-router-dom";

const services = [
  {
    id: 1,
    name: "تأمين المركبات",
    description: "تأمين شامل وضد الغير مع تغطية شاملة للحوادث",
    image: "https://images.unsplash.com/photo-1464207687429-7505649dae38?w=600&h=400&fit=crop",
    color: "from-blue-600",
  },
  {
    id: 2,
    name: "تأمين الحريق",
    description: "حماية العقارات والممتلكات من أخطار الحريق والحوادث",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=400&fit=crop",
    color: "from-red-600",
  },
  {
    id: 3,
    name: "التأمينات الهندسية",
    description: "تغطية المشاريع والمنشآت الهندسية والمعدات",
    image: "https://images.unsplash.com/photo-1541976590-713941d2b4e0?w=600&h=400&fit=crop",
    color: "from-amber-600",
  },
  {
    id: 4,
    name: "التأمين البحري والنقل",
    description: "حماية البضائع والسفن والشحنات البحرية والبرية",
    image: "https://images.unsplash.com/photo-1553531088-d16cf35ac0f9?w=600&h=400&fit=crop",
    color: "from-teal-600",
  },
  {
    id: 5,
    name: "وثيقة الحوادث الشخصية",
    description: "تغطية الحوادث الشخصية والإصابات للعاملين المصريين",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&h=400&fit=crop",
    color: "from-green-600",
  },
  {
    id: 6,
    name: "تأمينات الحوادث والمسئوليات",
    description: "تغطية الحوادث المتنوعة والمسئوليات المختلفة",
    image: "https://images.unsplash.com/photo-1450101499163-c8917c7b7482?w=600&h=400&fit=crop",
    color: "from-indigo-600",
  },
];

export default function Services() {
  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-navy-dark mb-4">
            خدمات التأمين التي نقدمها
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            نقدم مجموعة متنوعة من حلول التأمين العام المصممة لحماية الأفراد والممتلكات والأعمال وفقاً لأعلى معايير الجودة والالتزام
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <Link
              key={service.id}
              to="/services"
              className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${service.color} to-transparent opacity-40 group-hover:opacity-60 transition`}></div>
              </div>

              <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
                <h3 className="text-xl font-bold mb-2">{service.name}</h3>
                <p className="text-sm opacity-90">{service.description}</p>
              </div>

              <div className="absolute inset-0 bg-navy-dark/0 group-hover:bg-navy-dark/30 transition"></div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
