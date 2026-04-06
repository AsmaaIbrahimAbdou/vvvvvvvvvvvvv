import { Link } from "react-router-dom";
import { Phone, Mail, Facebook, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-navy-dark text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-red-primary rounded flex items-center justify-center">
                <span className="font-bold">م</span>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-sm leading-tight">مصر للتأمين</span>
                <span className="text-xs text-gray-400">فرع الكويت</span>
              </div>
            </div>
            <p className="text-gray-300 text-sm">
              شركة تأمين عريقة تخدم سوق الكويت منذ عام 1958 بأفضل التغطيات التأمينية
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold mb-4">الروابط السريعة</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <Link to="/" className="hover:text-red-primary transition">
                  الرئيسية
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-red-primary transition">
                  عن الشركة
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-red-primary transition">
                  الخدمات
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-red-primary transition">
                  اتصل بنا
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold mb-4">خدماتنا</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <a href="#" className="hover:text-red-primary transition">
                  تأمين المركبات
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-primary transition">
                  التأمينات الهندسية
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-primary transition">
                  تأمين الحريق
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-primary transition">
                  التأمين البحري والنقل
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-primary transition">
                  وثيقة الحوادث الشخصية
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold mb-4">تواصل معنا</h3>
            <div className="space-y-3 text-sm">
              <p className="flex items-center gap-2">
                <Phone size={16} />
                <a href="tel:+96522438260" className="hover:text-red-primary transition">
                  +965 2243 8260
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail size={16} />
                <a href="mailto:info@misrins-kw.com" className="hover:text-red-primary transition">
                  info@misrins-kw.com
                </a>
              </p>
              <div className="flex gap-3 mt-4">
                <a href="https://facebook.com/misrinsgroup" target="_blank" className="hover:text-red-primary transition">
                  <Facebook size={20} />
                </a>
                <a href="https://wa.me/96566177156" target="_blank" className="hover:text-red-primary transition">
                  <MessageCircle size={20} />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2024 مصر للتأمين - فرع الكويت. جميع الحقوق محفوظة
          </p>
          <div className="flex gap-6 mt-4 sm:mt-0 text-sm text-gray-400">
            <a href="#" className="hover:text-red-primary transition">
              سياسة الخصوصية
            </a>
            <a href="#" className="hover:text-red-primary transition">
              شروط الخدمة
            </a>
          </div>
        </div>
      </div>

      {/* Mobile CTA Button */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 p-4 bg-red-primary">
        <button className="w-full bg-white text-red-primary px-4 py-3 rounded font-bold hover:opacity-90 transition">
          تسجيل حادث
        </button>
      </div>
    </footer>
  );
}
