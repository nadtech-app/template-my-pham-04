import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  return <footer className="mt-16 bg-[#1c1c1c] text-white">
    <div className="container grid gap-10 py-12 md:grid-cols-[1.3fr_1fr_1fr]">
      <div><img src="/images/logo_footer.webp" alt="Sudes Perfume" className="mb-5 h-[58px] w-auto object-contain" /><p className="max-w-sm text-sm leading-7 text-white/70">Sudes Perfume – khám phá thế giới nước hoa tinh tế, sang trọng và đầy cảm xúc.</p>
        <p className="mt-5 flex gap-3 text-sm text-white/75"><MapPin size={18} /> NAD Technologies, TP. Hồ Chí Minh</p><a className="mt-3 flex gap-3 text-sm text-white/75" href="tel:0859571638"><Phone size={18} /> 0859.571.638</a><a className="mt-3 flex gap-3 text-sm text-white/75" href="mailto:nad.duyna@gmail.com"><Mail size={18} /> nad.duyna@gmail.com</a>
      </div>
      <div><h2 className="display mb-5 text-sm">Hỗ trợ khách hàng</h2><div className="grid gap-3 text-sm text-white/70">{[["Hướng dẫn mua hàng","/huong-dan-mua-hang"],["Hướng dẫn thanh toán","/huong-dan-thanh-toan"],["Chính sách vận chuyển","/chinh-sach-van-chuyen"],["Quy định bảo hành","/quy-dinh-bao-hanh"],["Câu hỏi thường gặp","/cau-hoi-thuong-gap"]].map(([t,h])=><Link key={h} href={h} className="hover:text-white">{t}</Link>)}</div></div>
      <div><h2 className="display mb-5 text-sm">Về Sudes</h2><div className="grid gap-3 text-sm text-white/70">{[["Giới thiệu","/gioi-thieu"],["Liên hệ","/lien-he"],["Tin tức","/blogs/all"],["Hệ thống cửa hàng","/he-thong-cua-hang"]].map(([t,h])=><Link key={h} href={h} className="hover:text-white">{t}</Link>)}</div></div>
    </div>
    <div className="border-t border-white/15 py-4 text-center text-xs text-white/55">© Sudes Perfume · Design &amp; development by <a href="https://nadtech.app/" className="text-white">NAD</a>.</div>
  </footer>;
}
