"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { Boxes, Check, Download, Eye, EyeOff, X } from "lucide-react";

function RapidLogo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <div className="grid size-8 place-items-center rounded-lg bg-[#ff4c3d] text-white shadow-[0_0_20px_rgba(255,76,61,.15)]">
        <Boxes size={20} strokeWidth={2.4} />
      </div>
      {!compact && (
        <span className="text-[29px] font-semibold tracking-[-0.035em] text-white">
          rapid<span className="text-[#ff4c3d]">erp</span>
        </span>
      )}
    </div>
  );
}

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showInstall, setShowInstall] = useState(true);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    router.push("/dashboard");
  }

  return (
    <main className="min-h-screen bg-[#061d21] text-white">
      {showInstall && (
        <div className="relative flex h-[92px] items-start bg-[#0d252b] px-5 py-4">
          <div className="flex gap-3">
            <div className="grid size-10 place-items-center rounded-lg bg-[#ff4c3d]">
              <Boxes size={23} />
            </div>
            <div>
              <p className="text-[13px] font-semibold">Add Rapid ERP to your home screen</p>
              <p className="mt-0.5 text-[11px] text-[#91a2a6]">
                Open Rapid ERP from an icon, full screen, like any other app
              </p>
              <button className="mt-2 flex h-7 items-center gap-1.5 rounded bg-[#4ba84b] px-3 text-[11px] font-semibold">
                <Download size={13} />
                Install
              </button>
            </div>
          </div>
          <button
            aria-label="Close install prompt"
            className="absolute right-5 top-4 text-[#779096]"
            onClick={() => setShowInstall(false)}
          >
            <X size={16} />
          </button>
        </div>
      )}

      <section className="grid min-h-[calc(100vh-92px)] lg:grid-cols-[35%_65%]">
        <div className="relative hidden overflow-hidden bg-[#09292f] lg:block">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(37,118,130,.18),transparent_40%),linear-gradient(135deg,#08262c,#061b20)]" />
          <div className="relative flex h-full flex-col px-[42px] pt-9">
            <RapidLogo />
            <div className="mt-[174px] max-w-[430px]">
              <h1 className="text-[32px] font-semibold leading-[1.2] tracking-[-0.02em]">
                One system for your whole
                <br />
                business
              </h1>
              <p className="mt-5 text-[14px] leading-6 text-[#c3d0d2]">
                Products, stock, sales, accounting and tax in one place, in
                <br className="hidden xl:block" />
                English and Arabic, on any device.
              </p>
              <ul className="mt-7 space-y-[17px] text-[12px] text-[#d6e0e1]">
                {[
                  "Sales, stock, accounts, HR and CRM in one system",
                  "In English and Arabic, on any device",
                  "Each person sees only what their role allows",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span className="grid size-5 place-items-center rounded-full bg-[#2f5262] text-[#9ed1dc]">
                      <Check size={13} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="relative grid min-h-[calc(100vh-92px)] place-items-center bg-[#061d21] px-5">
          <div className="absolute right-7 top-6 text-[12px] text-[#84989d]">العربية</div>
          <div className="w-full max-w-[390px]">
            <div className="mb-8 lg:hidden">
              <RapidLogo />
            </div>
            <div className="rounded-[10px] border border-[#18383d] bg-[#08252a] px-[31px] py-[32px] shadow-[0_18px_45px_rgba(0,0,0,.18)]">
              <h2 className="text-[23px] font-semibold tracking-[-0.02em]">Welcome back</h2>
              <p className="mt-2 text-[13px] text-[#93a5aa]">Sign in to your company</p>

              <form className="mt-7" onSubmit={handleSubmit}>
                <label htmlFor="user-id" className="block text-[12px] font-medium">
                  User ID
                </label>
                <input
                  id="user-id"
                  name="user-id"
                  defaultValue="ajay@alrafah.ae"
                  className="mt-2 h-10 w-full rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 text-[12px] text-[#dce5e6] outline-none transition focus:border-[#47a0af]"
                />
                <p className="mt-2 text-[10px] leading-4 text-[#71878d]">
                  Your name and your company, like ajay@alrafah.ae, is in your
                  <br />
                  welcome email. Not your email address.
                </p>

                <label htmlFor="password" className="mt-4 block text-[12px] font-medium">
                  Password
                </label>
                <div className="relative mt-2">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    defaultValue="password"
                    className="h-10 w-full rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 pr-14 text-[12px] text-[#dce5e6] outline-none transition focus:border-[#47a0af]"
                  />
                  <button
                    type="button"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    onClick={() => setShowPassword((value) => !value)}
                    className="absolute inset-y-0 right-3 flex items-center text-[11px] text-[#91a5aa]"
                  >
                    {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>

                <div className="mt-3 text-right">
                  <button type="button" className="text-[11px] text-[#9cabb0] hover:text-white">
                    Forgot your password?
                  </button>
                </div>

                <button
                  type="submit"
                  className="mt-4 h-10 w-full rounded-[5px] bg-[#4bad4b] text-[12px] font-semibold text-white transition hover:bg-[#55bd55]"
                >
                  Sign in
                </button>
              </form>

              <div className="mt-6 text-center text-[11px] text-[#75888d]">
                New company? <span className="font-semibold text-white">Start a free trial</span>
              </div>
              <p className="mt-3 text-center text-[10px] leading-4 text-[#71878d]">
                Work at a company that already uses Rapid ERP? Do not create an
                <br />
                account. Ask your company&apos;s admin for your User ID and password.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
