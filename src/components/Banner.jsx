import {
  FaDownload,
  FaEnvelope,
  FaGraduationCap,
  FaLocationDot,
  FaRocket,
} from "react-icons/fa6";
import {
  SiJavascript,
  SiMongodb,
  SiPython,
  SiReact,
  SiTailwindcss,
} from "react-icons/si";

const technologies = [
  { label: "React", Icon: SiReact, color: "#53d8ff" },
  { label: "Next.js", text: "N", color: "#ffffff" },
  { label: "Tailwind CSS", Icon: SiTailwindcss, color: "#38bdf8" },
  { label: "JavaScript", Icon: SiJavascript, color: "#f7df1e" },
  { label: "Python", Icon: SiPython, color: "#ffd43b" },
  { label: "Java", text: "J", color: "#f58a67" },
  { label: "MongoDB", Icon: SiMongodb, color: "#68cf55" },
];

function UniversityLogo({ className = "h-16 w-16" }) {
  return (
    <svg className={className} viewBox="0 0 100 100" fill="none" aria-label="Green University of Bangladesh">
      <path d="M50 4C62 18 67 31 50 48C33 31 38 18 50 4Z" fill="#63DE43" />
      <path d="M47 47C34 34 18 28 8 34C12 51 24 61 47 63V47Z" fill="#63DE43" />
      <path d="M53 47C66 34 82 28 92 34C88 51 76 61 53 63V47Z" fill="#63DE43" />
      <path d="M48 63C35 65 25 72 18 82C31 82 42 79 50 70V63H48Z" fill="#63DE43" />
      <path d="M52 63C65 65 75 72 82 82C69 82 58 79 50 70V63H52Z" fill="#63DE43" />
    </svg>
  );
}

export default function Banner() {
  return (
    <section
      className="relative mx-auto h-[768px] w-full max-w-[1366px] overflow-hidden bg-[#082b66] font-sans text-white"
      aria-label="Md. Shajalal Sojib portfolio banner"
    >
      <div className="absolute inset-0 bg-[linear-gradient(105deg,#07164a_0%,#07376f_55%,#0b87c7_100%)]" />
      <div className="absolute inset-y-0 left-0 w-[58%] bg-[linear-gradient(105deg,rgba(3,17,68,.98)_0%,rgba(4,42,91,.92)_76%,rgba(4,80,122,.38)_100%)]" />

      <div className="absolute right-0 top-0 h-[64%] w-[58%] overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(155deg,#89cdf4_0%,#b8e8fa_48%,#70b7dc_100%)]" />
        <div className="absolute bottom-0 left-[8%] h-[72%] w-[88%] bg-[#cbeaf5] [clip-path:polygon(18%_30%,100%_0,100%_100%,0_100%)]" />
        <div className="absolute bottom-0 left-[3%] h-[58%] w-[52%] bg-[#d6eef7] shadow-[0_-8px_30px_rgba(255,255,255,.5)] [clip-path:polygon(0_24%,100%_0,100%_100%,0_100%)]" />
        <div className="absolute bottom-0 left-[8%] h-[50%] w-[42%] border-b-[12px] border-l-[10px] border-t-[8px] border-[#d9f1f8]">
          {[0, 1, 2, 3].map((column) => (
            <div
              key={column}
              className="absolute top-[18%] h-[32%] w-[12%] bg-[#71acd1] shadow-[0_0_0_1px_rgba(255,255,255,.45)]"
              style={{ left: `${12 + column * 21}%` }}
            />
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 right-0 h-[34%] w-[55%] rotate-[-2deg] bg-[linear-gradient(145deg,#63c33c_0%,#71e34a_35%,#1e9e4c_36%,#08345a_100%)] [clip-path:polygon(7%_25%,100%_0,100%_100%,0_100%)]" />
      <div className="absolute bottom-[-8%] right-[-12%] h-[18%] w-[70%] rotate-[-8deg] border-t-[24px] border-[#69e32d] bg-[#07184b]/20" />
      <div className="absolute bottom-[-24%] left-[-6%] h-[34%] w-[68%] rotate-[-7deg] border-t-[25px] border-[#63de43] bg-[#082650]" />

      <div className="absolute left-0 top-0 h-full w-[64%] px-[6.2%] pt-[38px]">
        <header className="flex h-[72px] items-center">
          <UniversityLogo className="h-[68px] w-[68px]" />
          <div className="ml-[12px] min-w-[240px] text-[22px] font-bold leading-[1.12]">
            Green University
            <br />
            of Bangladesh
          </div>
          <div className="mx-[24px] h-[64px] w-px bg-white/65" />
          <div className="text-[17px] leading-[1.35]">
            Department of
            <br />
            <span className="font-bold">Computer Science and Engineering</span>
          </div>
        </header>

        <div className="mt-[46px]">
          <p className="font-[cursive] text-[52px] italic leading-none text-white">Hello, I&apos;m</p>
          <h1 className="mt-[7px] text-[66px] font-black leading-[1.05] tracking-[-1.5px]">
            Md. Shajalal <span className="text-[#5edf43]">Sojib</span>
          </h1>
          <p className="mt-[12px] text-[29px] leading-none">
            Computer Science Engineering <span className="text-[#63df43]">Student</span>
          </p>
        </div>

        <p className="mt-[30px] max-w-[610px] border-l-[6px] border-[#63df43] pl-[19px] text-[17px] leading-[1.55] text-white/95">
          I&apos;m a passionate CSE student at Green University of Bangladesh,
          <br />
          who loves to build modern web applications,
          <br />
          explore new technologies and turn ideas into reality.
        </p>

        <div className="mt-[22px] flex gap-[14px]">
          {technologies.map(({ label, Icon, text, color }) => (
            <div
              key={label}
              title={label}
              className="grid h-[66px] w-[66px] place-items-center rounded-[14px] border border-[#50aedd]/60 bg-[#071932]/80 shadow-[inset_0_0_18px_rgba(67,198,255,.12),0_5px_18px_rgba(2,8,26,.18)]"
            >
              {Icon ? (
                <Icon className="text-[38px]" style={{ color }} />
              ) : (
                <span className="text-[32px] font-bold" style={{ color }}>{text}</span>
              )}
            </div>
          ))}
        </div>

        <div className="mt-[22px] flex items-center gap-[22px]">
          <a href="#projects" className="flex h-[58px] w-[260px] items-center justify-center gap-[12px] rounded-full bg-[linear-gradient(90deg,#9aef45,#49d94b)] text-[17px] font-bold text-[#07152f] shadow-[0_8px_24px_rgba(83,226,70,.24)]">
            <FaRocket /> View My Projects <span className="text-[20px]">→</span>
          </a>
          <a href="/cv.pdf" download className="flex h-[58px] w-[220px] items-center justify-center gap-[12px] rounded-full border-2 border-[#65bcf4] bg-[#071932]/70 text-[17px] font-bold text-white shadow-[0_8px_24px_rgba(71,173,255,.16)]">
            <FaDownload /> Download CV
          </a>
        </div>

        <div className="mt-[28px] grid h-[74px] w-[674px] grid-cols-[1.08fr_1fr_1.15fr] items-center rounded-[15px] border border-[#4b86c4] bg-[#071932]/75 px-[20px] text-left backdrop-blur-sm">
          <div className="flex items-center gap-[12px]">
            <FaGraduationCap className="text-[36px]" />
            <p className="text-[13px] leading-[1.18]">
              <span className="font-bold">B.Sc. in CSE</span><br />
              Green University<br />
              of Bangladesh
            </p>
          </div>
          <div className="flex h-[48px] items-center gap-[12px] border-x border-white/35 px-[18px]">
            <FaLocationDot className="text-[31px] text-[#62df43]" />
            <p className="text-[13px] leading-[1.18]">
              <span className="font-bold">Dhaka, Bangladesh</span><br />
              My Home
            </p>
          </div>
          <div className="flex items-center gap-[12px] pl-[18px]">
            <FaEnvelope className="text-[31px]" />
            <p className="text-[13px] leading-[1.18]">
              <span className="font-bold">sojib@gmail.com</span><br />
              Let&apos;s Connect
            </p>
          </div>
        </div>

      </div>

      <div className="absolute right-[5.2%] top-[36px] z-20 text-right">
        <p className="font-[cursive] text-[42px] italic leading-[.88]">
          Dream Big
          <br />
          <span className="ml-[18px]">Build Bigger...</span>
        </p>
        <div className="ml-auto mt-[10px] h-[3px] w-[120px] rotate-[-12deg] rounded-full bg-[#63df43]" />
      </div>

      <div className="absolute bottom-0 right-[10.3%] z-10 h-[88%] w-[38%]">
        <img
          src="https://i.ibb.co.com/fYH0q8Lj/portfolio-portrait-1.png"
          alt="Md. Shajalal Sojib"
          className="h-full w-full object-contain object-bottom drop-shadow-[0_18px_30px_rgba(0,0,0,.45)]"
        />
      </div>

      <div className="absolute right-[2.3%] top-[215px] z-20 flex items-center gap-[8px]">
        <UniversityLogo className="h-[58px] w-[58px]" />
        <div className="text-[18px] font-bold leading-[1.12] text-[#082b66]">
          Green University
          <br />
          of Bangladesh
        </div>
      </div>
    </section>
  );
}
