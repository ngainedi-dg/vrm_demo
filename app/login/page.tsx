"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Building2 } from "lucide-react";
import { AvatarInitials } from "@/components/shared/AvatarInitials";
import { CURRENT_USER } from "@/lib/seed/users";

export default function LoginPage() {
  const router = useRouter();
  const [selected, setSelected] = useState(false);

  function handleContinue() {
    setSelected(true);
    setTimeout(() => router.push("/dashboard"), 350);
  }

  return (
    <div className="flex min-h-screen w-full">
      {/* Left panel */}
      <div className="relative hidden w-1/2 flex-col justify-between overflow-hidden bg-navy px-14 py-12 text-white lg:flex">
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{ background: "radial-gradient(circle at 30% 20%, #00568A 0%, transparent 55%)" }}
        />
        <div className="relative">
          <p className="text-xs font-semibold tracking-widest text-white/70 uppercase">
            Vendor Relationship Intelligence
          </p>
          <h1 className="mt-6 max-w-md text-4xl leading-tight font-bold">
            Every vendor relationship has a story.
            <br />
            <span className="text-[#7FC1E8]">Vendor360 makes sure it isn&apos;t lost.</span>
          </h1>
          <p className="mt-5 max-w-sm text-sm text-white/60">
            David Chen recently inherited ownership of Northstar Risk Data. See ten minutes of
            context instead of searching six months of email.
          </p>
        </div>
        <p className="relative text-xs text-white/40">Prepared for Verisk · Vendor360 demo</p>
      </div>

      {/* Right panel */}
      <div className="flex w-full flex-col justify-center bg-white px-8 py-12 lg:w-1/2 lg:px-20">
        <div className="mx-auto w-full max-w-sm">
          <div className="mb-10 flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-md bg-navy">
              <Building2 className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold text-navy">Vendor360</span>
            <span className="h-5 w-px bg-border" />
            <span className="text-sm text-slate-500">Vendor Relationship Management</span>
          </div>

          <p className="mb-3 text-xs font-semibold tracking-widest text-slate-400 uppercase">
            Demo access — one click
          </p>

          <button
            type="button"
            onClick={handleContinue}
            className={
              "flex w-full items-center gap-3 rounded-xl border px-4 py-3.5 text-left transition " +
              (selected
                ? "border-brand bg-brand text-white"
                : "border-border bg-white hover:border-brand-tint-strong hover:bg-brand-tint")
            }
          >
            <AvatarInitials
              name={CURRENT_USER.name}
              initials={CURRENT_USER.avatarInitials}
              size="md"
              className={selected ? "bg-white text-brand" : undefined}
            />
            <span>
              <span className="block text-sm font-semibold">Continue as {CURRENT_USER.name}</span>
              <span className={"block text-xs " + (selected ? "text-white/80" : "text-slate-500")}>
                {CURRENT_USER.title}
              </span>
            </span>
          </button>

          <div className="my-6 flex items-center gap-3">
            <span className="h-px flex-1 bg-border" />
            <span className="text-xs font-medium tracking-wide text-slate-400 uppercase">
              Or sign in manually
            </span>
            <span className="h-px flex-1 bg-border" />
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleContinue();
            }}
            className="space-y-4"
          >
            <div>
              <label className="mb-1.5 block text-xs font-medium tracking-wide text-slate-500 uppercase">
                Email
              </label>
              <input
                defaultValue={CURRENT_USER.email}
                className="w-full rounded-lg border border-border bg-canvas px-3 py-2.5 text-sm text-slate-500 outline-none"
                readOnly
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium tracking-wide text-slate-500 uppercase">
                Password
              </label>
              <input
                type="password"
                defaultValue="demo-access"
                className="w-full rounded-lg border border-border bg-canvas px-3 py-2.5 text-sm text-slate-500 outline-none"
                readOnly
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-lg bg-brand py-2.5 text-sm font-semibold text-white transition hover:bg-brand-hover"
            >
              Sign In
            </button>
          </form>

          <p className="mt-8 text-center text-xs text-slate-400">Vendor360 demo environment</p>
        </div>
      </div>
    </div>
  );
}
