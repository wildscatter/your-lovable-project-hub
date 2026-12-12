import { Link } from "react-router-dom";

export default function BrandLogo() {
  return (
    <Link to="/" aria-label="WildScatter VIP homepage" className="inline-flex items-center gap-2 sm:gap-3">
      <span aria-hidden="true" className="text-[30px] sm:text-[38px] leading-none bg-gradient-to-br from-[#fcaf45] via-[#f56040] to-[#c13584] bg-clip-text text-transparent">✦</span>
      <span className="text-lg min-[360px]:text-xl font-black uppercase tracking-[-.055em] text-white sm:text-3xl">WildScatter <span className="text-[#ff85a8]">VIP</span></span>
    </Link>
  );
}
