"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, Search, ShoppingBag, X } from "lucide-react";

const links = [
  ["Trang chủ", "/"], ["Giới thiệu", "/gioi-thieu"], ["Sản phẩm", "/collections/all"],
  ["Flash Sale", "/flash-sale"], ["Tin tức", "/blogs/all"], ["Liên hệ", "/lien-he"],
  ["Câu hỏi thường gặp", "/cau-hoi-thuong-gap"], ["Hệ thống cửa hàng", "/he-thong-cua-hang"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return <>
    <div className="bg-[#1c1c1c] px-3 py-2 text-center text-[10px] font-medium tracking-[.16em] text-white">BEST SELLING PERFUME　 ·　 SUBSCRIBE AND GET DISCOUNT　 ·　 FREE SHIPPING ON ORDER</div>
    <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-white/95 backdrop-blur">
      <div className="container flex h-[76px] items-center justify-between gap-5">
        <button aria-label="Mở menu" className="md:hidden" onClick={() => setOpen(true)}><Menu size={23} /></button>
        <Link href="/" aria-label="Sudes Perfume" className="shrink-0"><img src="/images/logo.webp" alt="Sudes Perfume" className="h-[52px] w-auto object-contain" /></Link>
        <nav className="hidden items-center gap-5 lg:flex">{links.map(([label, href]) => <Link key={href} href={href} className="whitespace-nowrap text-[12px] font-medium transition hover:text-[var(--rose)]">{label}</Link>)}</nav>
        <div className="flex items-center gap-4"><Link aria-label="Tìm kiếm" href="/collections/all"><Search size={19} /></Link><Link aria-label="Giỏ hàng" href="/collections/all"><ShoppingBag size={19} /></Link></div>
      </div>
      {open && <div className="fixed inset-0 z-50 bg-black/40" onClick={() => setOpen(false)}>
        <nav aria-label="Menu chính" className="h-full w-[min(86vw,360px)] bg-white p-6" onClick={e => e.stopPropagation()}>
          <div className="mb-8 flex items-center justify-between"><img src="/images/logo.webp" alt="Sudes Perfume" className="h-12 w-auto" /><button aria-label="Đóng menu" onClick={() => setOpen(false)}><X /></button></div>
          <div className="grid">{links.map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)} className="border-b border-[var(--line)] py-3">{label}</Link>)}</div>
        </nav>
      </div>}
    </header>
  </>;
}
