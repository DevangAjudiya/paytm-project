import Navbar from "./Nevbar";
import { useNavigate } from "react-router-dom";

const features = [
  { icon: "ti-send",         color: "blue",   title: "Send money",        desc: "Transfer to any UPI ID, mobile number, or bank account in seconds." },
  { icon: "ti-file-invoice", color: "green",  title: "Pay bills",         desc: "Electricity, water, gas, broadband — schedule and auto-pay all your bills." },
  { icon: "ti-wallet",       color: "yellow", title: "Paytm wallet",      desc: "Store balance and pay at millions of merchants with one tap." },
  { icon: "ti-chart-bar",    color: "gray",   title: "Spending insights", desc: "Track where your money goes with automatic categorisation." },
];

const steps = [
  { n: "1", title: "Create an account", desc: "Sign up with your mobile number and complete a quick KYC verification." },
  { n: "2", title: "Add your bank",     desc: "Link your existing bank account or use your Paytm wallet to get started." },
  { n: "3", title: "Send & receive",    desc: "Pay anyone instantly using their UPI ID, QR code, or phone number." },
];

const stats = [
  { value: "350M+", label: "Registered users" },
  { value: "₹10B+", label: "Transactions monthly" },
  { value: "2 sec",  label: "Average transfer time" },
  { value: "256-bit",label: "Encryption standard" },
];

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white font-sans">
      <Navbar />

      {/* Hero */}
      <section className="flex items-center justify-between gap-8 px-8 py-16 border-b border-gray-100">
        <div className="max-w-md">
          <span className="inline-flex items-center gap-1.5 bg-green-50 border border-green-200 text-green-700 text-xs rounded-full px-3 py-1 mb-5">
            ✓ Trusted by 350M+ users
          </span>
          <h1 className="text-4xl font-medium text-gray-900 leading-tight mb-4">
            Fast, simple payments for everyone
          </h1>
          <p className="text-base text-gray-500 leading-relaxed mb-7">
            Send money, pay bills, and manage your finances — all in one place. Instant transfers to any bank account.
          </p>
          <div className="flex gap-3">
            <button
              onClick={() => navigate("/signup")}
              className="h-10 px-5 bg-blue-50 border border-blue-200 text-blue-700 text-sm font-medium rounded-lg flex items-center gap-2 hover:opacity-80 transition-opacity"
            >
              Get started →
            </button>
            <button className="h-10 px-5 border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors">
              See how it works
            </button>
          </div>
        </div>

        {/* Mini transaction card */}
        <div className="w-56 bg-white border border-gray-100 rounded-xl p-5 flex flex-col gap-4 shrink-0">
          <div className="flex items-center justify-between">
            <div className="w-9 h-9 rounded-full bg-blue-50 flex items-center justify-center text-xs font-medium text-blue-600">JD</div>
            <span className="text-xs bg-green-50 text-green-700 px-2.5 py-1 rounded-full">✓ Sent</span>
          </div>
          <div>
            <p className="text-xs text-gray-400">You sent</p>
            <p className="text-2xl font-medium text-gray-900">₹2,500</p>
            <p className="text-xs text-gray-400 mt-0.5">to Priya Sharma · just now</p>
          </div>
          <div className="h-px bg-gray-100" />
          <div className="flex flex-col gap-2.5">
            {[
              { label: "HDFC Bank",       sub: "Yesterday",  amt: "+₹8,000", positive: true },
              { label: "Electricity bill", sub: "2 days ago", amt: "−₹650",  positive: false },
            ].map(({ label, sub, amt, positive }) => (
              <div key={label} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-gray-50 flex items-center justify-center text-gray-400 text-xs">₹</div>
                  <div>
                    <p className="text-xs font-medium text-gray-800">{label}</p>
                    <p className="text-xs text-gray-400">{sub}</p>
                  </div>
                </div>
                <span className={`text-xs font-medium ${positive ? "text-green-600" : "text-red-500"}`}>{amt}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <div className="grid grid-cols-4 border-b border-gray-100">
        {stats.map(({ value, label }) => (
          <div key={label} className="px-8 py-6 border-r border-gray-100 last:border-r-0">
            <p className="text-xl font-medium text-gray-900 mb-1">{value}</p>
            <p className="text-xs text-gray-500">{label}</p>
          </div>
        ))}
      </div>

      {/* Features */}
      <section className="px-8 py-12 border-b border-gray-100">
        <p className="text-xs font-medium text-gray-400 tracking-widest uppercase mb-2">what we offer</p>
        <h2 className="text-xl font-medium text-gray-900 mb-8">Everything you need to manage money</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {features.map(({ title, desc, icon }) => (
            <div key={title} className="bg-white border border-gray-100 rounded-xl p-5">
              <div className="w-9 h-9 rounded-lg bg-blue-50 flex items-center justify-center mb-4">
                <i className={`ti ${icon} text-blue-600`} style={{ fontSize: 18 }} aria-hidden />
              </div>
              <p className="text-sm font-medium text-gray-900 mb-1.5">{title}</p>
              <p className="text-xs text-gray-500 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="px-8 py-12 border-b border-gray-100">
        <p className="text-xs font-medium text-gray-400 tracking-widest uppercase mb-2">how it works</p>
        <h2 className="text-xl font-medium text-gray-900 mb-8">Up and running in minutes</h2>
        <div className="grid grid-cols-3 gap-6">
          {steps.map(({ n, title, desc }) => (
            <div key={n} className="flex flex-col gap-3">
              <div className="w-7 h-7 rounded-full bg-blue-50 flex items-center justify-center text-xs font-medium text-blue-600">{n}</div>
              <p className="text-sm font-medium text-gray-900">{title}</p>
              <p className="text-xs text-gray-500 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-8 py-12 bg-gray-50 border-b border-gray-100 flex items-center justify-between gap-6">
        <div>
          <h2 className="text-xl font-medium text-gray-900 mb-1.5">Ready to get started?</h2>
          <p className="text-sm text-gray-500">Join 350 million people who trust paytm for their daily payments.</p>
        </div>
        <div className="flex gap-3 shrink-0">
          <button onClick={() => navigate("/signup")} className="h-10 px-5 bg-blue-50 border border-blue-200 text-blue-700 text-sm font-medium rounded-lg flex items-center gap-2 hover:opacity-80">
            Create free account →
          </button>
          <button onClick={() => navigate("/login")} className="h-10 px-5 border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-white">
            Log in
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-8 py-5 flex items-center justify-between">
        <p className="text-xs text-gray-400">© 2026 paytm. All rights reserved.</p>
        <div className="flex gap-4">
          {["Privacy", "Terms", "Security", "Contact"].map((l) => (
            <span key={l} className="text-xs text-gray-400 cursor-pointer hover:text-gray-600">{l}</span>
          ))}
        </div>
      </footer>
    </div>
  );
}