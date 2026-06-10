/**
 * Shared footer (Figma "Frame 1"). Top border + gray text. "بحُب" is purple,
 * and the two creator names link out to their X accounts.
 */
export default function Footer() {
  return (
    <footer className="relative z-10 w-full border-t-2 border-figma-gray py-5 text-center">
      <p className="px-4 text-[13px] leading-relaxed text-figma-gray sm:text-[14px]">
        <span>صنع </span>
        <span className="text-figma-accent">بحُب</span>
        <span> من قبل </span>
        <a
          href="https://x.com/ALKHIA6"
          target="_blank"
          rel="noopener noreferrer"
          className="cursor-target text-white/55 underline-offset-4 transition-colors hover:text-figma-accent hover:underline"
        >
          محمد الخياط
        </a>
        <span> &amp; </span>
        <a
          href="https://x.com/a_xlh7"
          target="_blank"
          rel="noopener noreferrer"
          className="cursor-target text-white/55 underline-offset-4 transition-colors hover:text-figma-accent hover:underline"
        >
          أضواء الغامدي
        </a>
        <span> بالتعاون مع فعالية أسبوع الفضاء العالمي بجامعة الملك عبدالعزيز | 2026</span>
      </p>
    </footer>
  );
}
