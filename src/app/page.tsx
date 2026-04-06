import Image from "next/image";

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center bg-[#3b153e] text-white font-sans text-center px-4 overflow-hidden">
      {/* Subtle animated background gradients */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-[#5d2162] rounded-full mix-blend-screen filter blur-[100px] opacity-60 animate-pulse-slow"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#ffd700] rounded-full mix-blend-screen filter blur-[150px] opacity-20 animate-pulse-slow" style={{ animationDelay: '2s' }}></div>

      <div className="relative z-10 flex flex-col items-center max-w-2xl mx-auto space-y-8">
        <Image
          src="https://res.cloudinary.com/dfwty72r9/image/upload/q_auto/f_auto/v1775519265/AlphaCapitalD-logo_qbqkkt.png"
          alt="Alpha Capital D Logo"
          width={280}
          height={120}
          priority
          className="mb-4 object-contain"
          unoptimized
        />

        <div className="space-y-4">
          <h1 className="text-4xl md:text-5xl font-black tracking-tight text-[#ffd700] drop-shadow-md">
            Under Construction
          </h1>
          <p className="text-lg md:text-xl text-zinc-300 font-medium pb-8 drop-shadow-sm leading-relaxed max-w-xl mx-auto">
            We are crafting an exceptional new digital experience for Alpha Capital D. <br className="hidden md:block" /> Please check back soon.
          </p>
        </div>
        
        <div className="h-1 w-24 bg-gradient-to-r from-transparent via-[#ffd700] to-transparent opacity-50 rounded-full"></div>
      </div>
    </div>
  );
}
