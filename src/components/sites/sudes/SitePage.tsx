import Link from "next/link";
import { notFound } from "next/navigation";
import pages from "@/data/pages.json";

type Card = { title: string; href: string; image: string | null; price: string };
type Block = { title: string; text: string; images: { src: string; alt: string }[]; links: { label: string; href: string }[]; items: Card[]; sourceClass: string };
type Entry = { slug: string; path: string; title: string; description: string; kind: string; template: string; blocks: Block[]; detail: { images?: string[]; price?: string; brand?: string; date?: string; bodyHtml?: string } };
const entries = pages as Entry[];
const entryAt = (slug: string) => entries.find(x => x.slug === slug);

function RichText({ html, className = "" }: { html: string; className?: string }) {
  return <div className={`content-body ${className}`} dangerouslySetInnerHTML={{ __html: html }} />;
}

function PageHero({ title, parent }: { title: string; parent?: string }) {
  return <div className="bg-[var(--blush)] py-12 text-center sm:py-16"><div className="container"><p className="mb-3 text-xs text-[var(--muted)]"><Link href="/">Trang chủ</Link>{parent && <> / {parent}</>} / {title}</p><h1 className="display text-xl sm:text-3xl">{title}</h1></div></div>;
}

function ProductCard({ item }: { item: Card }) {
  return <Link href={item.href} className="group block min-w-0"><div className="aspect-[4/4.8] overflow-hidden bg-[#f7f5f3]">{item.image && <img src={item.image} alt={item.title} loading="lazy" className="size-full object-cover transition duration-500 group-hover:scale-[1.04]" />}</div><h3 className="mt-3 line-clamp-2 min-h-10 text-sm font-medium group-hover:text-[var(--rose)]">{item.title}</h3>{item.price && <p className="mt-1 text-sm text-[var(--rose)]">{item.price}</p>}</Link>;
}

function Section({ block, index }: { block: Block; index: number }) {
  const cards = block.items.filter(x => x.title || x.image);
  return <section className={`py-10 sm:py-14 ${index % 2 ? "bg-[#fffdfc]" : ""}`}><div className="container">
    <div className="mb-6 flex items-end justify-between gap-5"><div>{block.title && <><p className="eyebrow mb-2">Sudes Perfume</p><h2 className="display text-lg sm:text-2xl">{block.title}</h2></>}</div>{block.links[0] && <Link className="shrink-0 text-xs font-medium text-[var(--rose)]" href={block.links[0].href}>Khám phá thêm →</Link>}</div>
    {block.images.length > 0 && block.sourceClass.includes("slider") && <div className="mb-7 grid gap-3 sm:grid-cols-2">{block.images.slice(0,2).map((image,i)=><Link key={image.src+i} href={block.links[i]?.href ?? "/collections/all"}><img src={image.src} alt={image.alt} className="max-h-[430px] w-full object-cover" /></Link>)}</div>}
    {block.text && !cards.length && !block.sourceClass.includes("slider") && <p className="mb-5 max-w-3xl text-sm leading-7 text-[var(--muted)]">{block.text.slice(0,460)}</p>}
    {cards.length > 0 && <div className="grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 lg:grid-cols-4">{cards.slice(0,8).map((item,i)=><ProductCard key={`${item.href}-${i}`} item={item} />)}</div>}
    {!cards.length && block.images.length > 0 && !block.sourceClass.includes("slider") && <div className="grid gap-4 sm:grid-cols-3">{block.images.slice(0,3).map((im,i)=><img key={im.src+i} src={im.src} alt={im.alt} className="max-h-80 w-full object-cover" loading="lazy" />)}</div>}
    {block.links.length > 1 && !cards.length && <div className="mt-4 flex flex-wrap gap-2">{block.links.slice(0,8).map((link,i)=><Link key={link.href+i} href={link.href} className="rounded-full border border-[var(--line)] px-4 py-2 text-xs hover:border-[var(--rose)]">{link.label}</Link>)}</div>}
  </div></section>;
}

export function HomePage() {
  const home = entryAt("");
  if (!home) notFound();
  return <>
    <section className="relative bg-[#f5f1ed]">{home.blocks[0]?.images[0] && <img src={home.blocks[0].images[0].src} alt={home.blocks[0].images[0].alt} className="max-h-[610px] min-h-[320px] w-full object-cover" />}<div className="container py-7 sm:py-10"><p className="eyebrow">Sudes Perfume</p><h1 className="display mt-3 max-w-2xl text-2xl leading-tight sm:text-4xl">Perfume &amp; Cologne<br />Long Lasting Women&apos;s Perfumes</h1><Link href="/collections/all" className="mt-5 inline-block bg-[var(--ink)] px-6 py-3 text-xs font-medium text-white">KHÁM PHÁ NGAY</Link></div></section>
    {home.blocks.slice(1).map((b,i)=><Section key={`${b.sourceClass}-${i}`} block={b} index={i} />)}
  </>;
}

export function SitePage({ slug }: { slug: string }) {
  const page = entryAt(slug);
  if (!page) notFound();
  if (page.kind === "home") return <HomePage />;
  const isDetail = page.kind === "product" || page.kind === "article";
  const cards = page.blocks.flatMap(b => b.items).filter(x => x.title || x.image);
  return <>
    <PageHero title={page.title} parent={page.kind === "product" ? "Sản phẩm" : page.kind === "article" ? "Tin tức" : undefined} />
    {page.kind === "product" ? <section className="container py-10"><div className="grid gap-8 lg:grid-cols-2">
      <div className="grid grid-cols-2 gap-3">{(page.detail.images ?? []).map((src,i)=><img key={src+i} src={src} alt={page.title} className="w-full bg-[#f7f5f3] object-cover" />)}</div>
      <div className="lg:pt-8"><p className="eyebrow">{page.detail.brand || "Sudes Perfume"}</p><h2 className="display my-3 text-xl sm:text-2xl">{page.title}</h2><p className="mb-6 text-xl font-medium text-[var(--rose)]">{page.detail.price || "Liên hệ"}</p><p className="mb-5 text-sm leading-7 text-[var(--muted)]">Miễn phí vận chuyển · Giao hàng toàn quốc · Chính sách bảo hành và đổi trả</p><a href="tel:0859571638" className="inline-block bg-[var(--ink)] px-8 py-3 text-xs font-medium text-white">ĐẶT HÀNG · 0859.571.638</a></div>
      </div>{page.detail.bodyHtml && <article className="mx-auto mt-12 max-w-3xl"><RichText html={page.detail.bodyHtml} /></article>}{cards.length > 0 && <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4">{cards.slice(0,4).map((item,i)=><ProductCard key={`${item.href}-${i}`} item={item} />)}</div>}</section> : null}
    {page.kind === "article" ? <article className="container grid max-w-6xl gap-10 py-10 lg:grid-cols-[minmax(0,2fr)_minmax(220px,1fr)]"><div><p className="eyebrow mb-3">{page.detail.date || "Sudes Perfume"}</p><h2 className="display mb-7 text-xl leading-relaxed sm:text-2xl">{page.title}</h2><RichText html={page.detail.bodyHtml ?? ""} /></div><aside><h2 className="display border-b border-[var(--line)] pb-4 text-sm">Bài viết nổi bật</h2><div className="mt-4 grid gap-4">{entries.filter(x=>x.kind==="article" && x.slug!==slug).slice(0,6).map(x=><Link key={x.slug} href={`/${x.slug}`} className="text-sm hover:text-[var(--rose)]">{x.title}</Link>)}</div></aside></article> : null}
    {!isDetail && <>
      {page.kind === "contact" && <section className="container grid gap-8 py-10 md:grid-cols-2"><div className="rounded bg-[var(--blush)] p-7"><h2 className="display mb-5 text-lg">Sudes liên hệ với bạn</h2><p className="mb-3">Điện thoại: <a href="tel:0859571638">0859.571.638</a></p><p className="mb-3">Email: <a href="mailto:nad.duyna@gmail.com">nad.duyna@gmail.com</a></p><p>Địa chỉ: NAD Technologies, TP. Hồ Chí Minh</p></div><form className="grid gap-3"><input aria-label="Họ tên" placeholder="Họ và tên" className="border border-[var(--line)] px-4 py-3" /><input type="email" aria-label="Email" placeholder="Email" className="border border-[var(--line)] px-4 py-3" /><textarea aria-label="Nội dung" placeholder="Nội dung" rows={5} className="border border-[var(--line)] px-4 py-3" /><button className="bg-[var(--ink)] px-6 py-3 text-white">GỬI LIÊN HỆ</button></form></section>}
      {cards.length > 0 && <section className="container grid grid-cols-2 gap-x-4 gap-y-8 py-10 sm:grid-cols-3 lg:grid-cols-4">{cards.slice(0,32).map((item,i)=><ProductCard key={`${item.href}-${i}`} item={item} />)}</section>}
      {page.blocks.filter(b=>!b.items.length).map((b,i)=><Section key={`${b.sourceClass}-${i}`} block={b} index={i} />)}
    </>}
  </>;
}
