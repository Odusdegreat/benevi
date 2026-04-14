import { SocialButton } from "./_components/social-button"
import { FaApple } from "react-icons/fa"
import beneviLogo from "@/assets/Benevilogo.svg"
import googleIcon from "@/assets/googleicon.svg"

type SplashPageProps = {
  onGoogleContinue?: () => void
}

export default function SplashPage({ onGoogleContinue }: SplashPageProps) {
  return (
    <div className="relative h-screen w-full overflow-hidden bg-black text-white">
      {/* 🌑 Background (no image for now) */}
      <div className="absolute inset-0 bg-linear-to-b from-black via-black to-black" />

      {/* 💡 Subtle glow (matches your design feel) */}
      <div className="absolute top-32 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-green-500/20 blur-3xl" />

      {/* 📦 Content */}
      <div className="relative z-10 flex h-full flex-col justify-between px-6 py-10">
        {/* 🟢 Logo Section */}
        <div className="mt-24 text-center">
          <img
            src={beneviLogo}
            alt="Benevi"
            className="mx-auto h-auto w-72"
          />
        </div>

        {/* 🔽 Bottom Section */}
        <div className="space-y-4">
          <SocialButton
            icon={<img src={googleIcon} alt="" className="h-5 w-5" />}
            label="Continue with Google"
            onClick={onGoogleContinue}
          />

          <SocialButton icon={<FaApple />} label="Continue with Apple" />

          {/* Divider text */}
          <p className="font-bitcount-prop-single mt-4 text-center text-[14px] leading-[120%] font-medium tracking-[0.03em] uppercase text-[var(--app-text-muted)]">
            ALREADY HAVE AN ACCOUNT?{" "}
            <span className="cursor-pointer font-medium text-white">
              SIGN IN
            </span>
          </p>

          {/* Terms */}
          <p className="px-4 text-center text-[10px] leading-relaxed text-[var(--app-text-muted)]/70">
            By continuing, you agree to our{" "}
            <span className="underline">Terms</span> and{" "}
            <span className="underline">Privacy Policy</span>.
          </p>
        </div>
      </div>
    </div>
  )
}
