
import React from 'react';
import { Facebook, Instagram, Linkedin, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="pt-24 pb-14 px-6 border-t border-gray-100 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Newsletter Section */}
        <div className="bg-nova-green rounded-[4rem] p-12 md:p-20 flex flex-col md:flex-row items-center justify-between gap-16 mb-32 shadow-2xl overflow-hidden relative border border-black/5">
          <div className="relative z-10 max-w-xl text-start">
            <h3 className="text-5xl md:text-6xl font-black mb-8 leading-tight">انضم إلى نشرتنا لتبقى على اطلاع دائم.</h3>
            <p className="text-xl text-gray-900 font-bold opacity-80">بالاشتراك، فإنك توافق على سياسة الخصوصية الخاصة بنا وتقدم موافقتك على تلقي التحديثات من شركتنا.</p>
          </div>
          <div className="relative z-10 w-full md:w-auto">
            <form className="flex flex-col sm:flex-row gap-5 bg-white/40 p-3 rounded-[3rem] backdrop-blur-xl shadow-inner">
              <input 
                type="email" 
                placeholder="أدخل بريدك الإلكتروني" 
                className="bg-white px-10 py-6 rounded-full w-full md:w-[400px] outline-none border-none text-lg font-black shadow-sm"
                required
              />
              <button className="bg-black text-white px-12 py-6 rounded-full font-black text-lg hover:bg-gray-800 transition-all hover:scale-105 active:scale-95 shadow-2xl">
                اشترك الآن
              </button>
            </form>
          </div>
          <div className="absolute top-0 end-0 w-[600px] h-[600px] bg-white/10 rounded-full -me-56 -mt-56 blur-3xl" />
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-20 mb-32">
          <div className="col-span-2 lg:col-span-2">
            <div className="bg-black text-white px-8 py-3 rounded-2xl font-black text-4xl inline-block mb-12 shadow-xl">
              نوفا.
            </div>
            <p className="text-gray-500 max-w-sm leading-loose font-bold text-xl">
              تمكين العلامات التجارية من الوصول إلى أقصى إمكاناتها من خلال إدارة وسائل التواصل الاجتماعي الإبداعية والقائمة على البيانات والذكاء الاصطناعي.
            </p>
          </div>
          
          <div className="text-start">
            <h4 className="font-black text-2xl mb-10">روابط سريعة</h4>
            <ul className="space-y-6 text-lg text-gray-400 font-black">
              <li><a href="#" className="hover:text-black transition-colors">من نحن</a></li>
              <li><a href="#" className="hover:text-black transition-colors">خدماتنا</a></li>
              <li><a href="#" className="hover:text-black transition-colors">دراسات الحالة</a></li>
              <li><a href="#" className="hover:text-black transition-colors">المدونة</a></li>
              <li><a href="#" className="hover:text-black transition-colors">اتصل بنا</a></li>
            </ul>
          </div>
          
          <div className="text-start">
            <h4 className="font-black text-2xl mb-10">اتصل بنا</h4>
            <ul className="space-y-6 text-lg text-gray-400 font-black">
              <li dir="ltr" className="text-end">01234 567 890</li>
              <li>info@nova.agency</li>
              <li className="leading-loose">مجمع مكاتب نوفا الرقمي<br />13 شارع الإبداع<br />مانشستر</li>
            </ul>
          </div>
          
          <div className="text-start">
            <h4 className="font-black text-2xl mb-10">تابعنا</h4>
            <ul className="space-y-6 text-lg text-gray-400 font-black">
              <li><a href="#" className="flex items-center gap-5 hover:text-black transition-colors"><Facebook size={24} /> فيسبوك</a></li>
              <li><a href="#" className="flex items-center gap-5 hover:text-black transition-colors"><Instagram size={24} /> إنستغرام</a></li>
              <li><a href="#" className="flex items-center gap-5 hover:text-black transition-colors"><Twitter size={24} /> إكس (تويتر)</a></li>
              <li><a href="#" className="flex items-center gap-5 hover:text-black transition-colors"><Linkedin size={24} /> لينكد إن</a></li>
            </ul>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="pt-12 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-8 text-base text-gray-400 font-black">
          <p>© 2024 نوفا X - <a href="#" className="hover:underline">التراخيص</a></p>
          <p>تم التصميم بواسطة <span className="text-black">Influx®</span> - مدعوم بواسطة <span className="text-black">Webflow</span></p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
