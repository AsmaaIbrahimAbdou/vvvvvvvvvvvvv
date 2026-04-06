import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, Phone, Mail, Facebook, MessageCircle } from "lucide-react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-light shadow-sm" style={{ boxShadow: "6px 6px 9px rgba(0,0,0,0.2)" }}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0">
            <div className="flex items-center gap-2">
              <div className="w-12 h-12 bg-red-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">م</span>
              </div>
              <div className="hidden sm:flex flex-col">
                <span className="font-bold text-sm text-navy-dark leading-tight">
                  مصر للتأمين
                </span>
                <span className="text-xs text-gray-600">
                  فرع الكويت
                </span>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-navy-dark hover:text-red-primary font-medium transition">
              الرئيسية
            </Link>
            <div className="relative group">
              <button className="text-navy-dark hover:text-red-primary font-medium transition">
                عن الشركة
              </button>
              <div className="absolute left-0 mt-0 w-48 bg-white border border-gray-200 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition">
                <Link to="/about" className="block px-4 py-2 hover:bg-red-light text-navy-dark">
                  فرع الكويت
                </Link>
                <Link to="/about" className="block px-4 py-2 hover:bg-red-light text-navy-dark border-t">
                  نبذة عنا
                </Link>
              </div>
            </div>
            <div className="relative group">
              <button className="text-navy-dark hover:text-red-primary font-medium transition">
                الخدمات التأمينية
              </button>
              <div className="absolute left-0 mt-0 w-56 bg-white border border-gray-200 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition">
                <Link to="/services" className="block px-4 py-2 hover:bg-red-light text-navy-dark">
                  تأمين المركبات (شامل وضد الغير)
                </Link>
                <Link to="/services" className="block px-4 py-2 hover:bg-red-light text-navy-dark border-t">
                  التأمينات الهندسية
                </Link>
                <Link to="/services" className="block px-4 py-2 hover:bg-red-light text-navy-dark border-t">
                  تأمين الحريق
                </Link>
                <Link to="/services" className="block px-4 py-2 hover:bg-red-light text-navy-dark border-t">
                  التأمين البحري والنقل
                </Link>
                <Link to="/services" className="block px-4 py-2 hover:bg-red-light text-navy-dark border-t">
                  وثيقة الحوادث الشخصية
                </Link>
                <Link to="/services" className="block px-4 py-2 hover:bg-red-light text-navy-dark border-t">
                  تأمينات الحوادث والمسئوليات
                </Link>
              </div>
            </div>
            <Link to="/contact" className="text-navy-dark hover:text-red-primary font-medium transition">
              اتصل بنا
            </Link>
          </nav>

          {/* Social Links & CTA */}
          <div className="hidden sm:flex items-center gap-4">
            <div className="flex items-center gap-2">
              <a href="tel:+96522438260" className="text-gray-600 hover:text-red-primary transition" title="اتصل بنا">
                <Phone size={18} />
              </a>
              <a href="mailto:info@misrins-kw.com" className="text-gray-600 hover:text-red-primary transition" title="البريد الإلكتروني">
                <Mail size={18} />
              </a>
              <a href="https://facebook.com/misrinsgroup" target="_blank" className="text-gray-600 hover:text-red-primary transition" title="فيسبوك">
                <Facebook size={18} />
              </a>
              <a href="https://wa.me/96566177156" target="_blank" className="text-gray-600 hover:text-red-primary transition" title="واتس آب">
                <MessageCircle size={18} />
              </a>
            </div>
            <button className="bg-red-primary text-white px-6 py-2 rounded font-medium hover:opacity-90 transition">
              تسجيل إخطار حادث
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <nav className="md:hidden pb-4 border-t">
            <Link to="/" className="block px-4 py-2 text-navy-dark hover:bg-red-light">
              الرئيسية
            </Link>
            <Link to="/about" className="block px-4 py-2 text-navy-dark hover:bg-red-light">
              عن الشركة
            </Link>
            <Link to="/services" className="block px-4 py-2 text-navy-dark hover:bg-red-light">
              الخدمات
            </Link>
            <Link to="/contact" className="block px-4 py-2 text-navy-dark hover:bg-red-light">
              اتصل بنا
            </Link>
            <button className="w-full mt-2 bg-red-primary text-white px-4 py-2 rounded font-medium hover:opacity-90 transition">
              تسجيل حادث
            </button>
          </nav>
        )}
      </div>
    </header>
  );
}
