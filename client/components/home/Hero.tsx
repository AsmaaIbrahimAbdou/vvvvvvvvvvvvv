export default function Hero() {
  return (
    <section className="relative w-full h-[500px] md:h-[600px] overflow-hidden bg-navy-dark">
      {/* Video Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-navy-dark/85 to-navy-dark/70 z-10"></div>
      <video
        autoPlay
        muted
        loop
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source
          src="https://videos.unsplash.com/output_video_frame-5c73c6e1-23c0-49d5-aecb-ab0a50ae1309?w=1200"
          type="video/mp4"
        />
      </video>

      {/* Content */}
      <div className="absolute inset-0 z-20 flex items-center justify-center">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            حلول تأمينية شاملة
          </h1>
          <p className="text-lg md:text-xl text-gray-100 mb-8 max-w-2xl mx-auto">
            شركة مصر للتأمين - فرع الكويت نقدم خدمات تأمينية متكاملة تحمي أموالك وممتلكاتك بأفضل التغطيات والأسعار
          </p>
          <button className="bg-red-primary hover:bg-red-dark text-white font-bold py-3 px-8 rounded-lg transition text-lg transform hover:-translate-y-1 shadow-md hover:shadow-lg" style={{ backgroundColor: "#d71920" }}>
            طلب عرض سعر
          </button>
        </div>
      </div>
    </section>
  );
}
