"use client";

import { useState } from "react";
import { Send, CheckCircle2, Loader2 } from "lucide-react";

export default function SidebarForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name.trim()) {
      setError("Please enter your name");
      return;
    }
    if (!phone.trim()) {
      setError("Please enter your mobile number");
      return;
    }
    if (!/^[6-9]\d{9}$/.test(phone.trim())) {
      setError("Please enter a valid 10-digit mobile number");
      return;
    }

    setIsLoading(true);

    // Simulate API Submission
    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
      console.log("Naina Analytics Hook: Blog Sidebar Lead Captured", { name, phone });
    }, 1200);
  };

  return (
    <div className="font-sans">
      {!isSuccess ? (
        <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="sidebar-name" className="text-[10px] font-bold text-white/70 uppercase tracking-wide">
              Full Name *
            </label>
            <input
              id="sidebar-name"
              type="text"
              placeholder="e.g. Gaurav Kumar"
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={isLoading}
              className="w-full bg-navy-950 border border-white/10 rounded-lg px-3.5 py-2 text-xs text-white placeholder-white/20 focus:outline-none focus:border-gold-400/40 focus:ring-1 focus:ring-gold-400/20"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="sidebar-phone" className="text-[10px] font-bold text-white/70 uppercase tracking-wide">
              Mobile Number *
            </label>
            <input
              id="sidebar-phone"
              type="tel"
              placeholder="e.g. 9876543210"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              disabled={isLoading}
              className="w-full bg-navy-950 border border-white/10 rounded-lg px-3.5 py-2 text-xs text-white placeholder-white/20 focus:outline-none focus:border-gold-400/40 focus:ring-1 focus:ring-gold-400/20"
            />
          </div>

          {error && <span className="text-[10px] font-medium text-red-400 text-center">{error}</span>}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-gold-400 text-navy-950 rounded-lg py-2.5 text-xs font-bold uppercase tracking-wider hover:bg-gold-300 hover:shadow-gold transition-all duration-300 mt-2 cursor-pointer flex items-center justify-center gap-1.5 active:scale-95 disabled:opacity-50 disabled:pointer-events-none"
          >
            {isLoading ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                Transmitting...
              </>
            ) : (
              <>
                <Send className="h-3.5 w-3.5" />
                Submit Inquiry
              </>
            )}
          </button>
        </form>
      ) : (
        <div className="flex flex-col items-center justify-center text-center py-4 bg-emerald-500/5 rounded-xl border border-emerald-500/20 p-4">
          <CheckCircle2 className="h-7 w-7 text-emerald-400 mb-2" />
          <h5 className="text-xs font-bold text-white leading-none">Inquiry Registered</h5>
          <p className="text-[10px] text-white/60 leading-normal mt-1.5 max-w-[180px]">
            We will call you shortly at <span className="text-gold-400 font-semibold">{phone}</span> to discuss your query.
          </p>
        </div>
      )}
    </div>
  );
}
