import Image from 'next/image';

const Logo = ({ className = "" }: { className?: string }) => {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="relative h-10 w-10">
        <Image 
          src="/BM Logo.png" 
          alt="Butt Traders Logo" 
          fill
          className="object-contain"
          priority
        />
      </div>
      <span className="text-xl font-extrabold tracking-tighter text-foreground">
        Butt<span className="text-brand-yellow"> Traders</span>
      </span>
    </div>
  );
};

export default Logo;
