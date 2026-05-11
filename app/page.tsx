export default function Page() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-20 flex flex-col gap-20">

      {/* Hero */}
      <section className="flex flex-col gap-6 text-center">
        <span className="text-xs uppercase tracking-widest text-[#58a6ff] font-semibold">
          AI Prompt Management
        </span>
        <h1 className="text-4xl font-bold text-white leading-tight">
          A/B Test AI Prompts with<br />
          <span className="text-[#58a6ff]">Automatic Traffic Splitting</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto">
          Proxy your LLM calls through our platform to split traffic between prompt versions,
          track latency, quality scores, and custom metrics — all from one dashboard.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center mt-2">
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="bg-[#58a6ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg hover:bg-[#79b8ff] transition-colors"
          >
            Start for $29/mo
          </a>
          <a
            href="#faq"
            className="border border-[#30363d] text-[#c9d1d9] px-8 py-3 rounded-lg hover:border-[#58a6ff] transition-colors"
          >
            Learn more
          </a>
        </div>
        <ul className="flex flex-wrap justify-center gap-4 text-sm text-[#8b949e] mt-2">
          <li>✓ Drop-in API proxy</li>
          <li>✓ Real-time analytics</li>
          <li>✓ No vendor lock-in</li>
          <li>✓ Works with any LLM</li>
        </ul>
      </section>

      {/* Pricing */}
      <section className="flex flex-col gap-6 items-center">
        <h2 className="text-2xl font-bold text-white">Simple Pricing</h2>
        <div className="w-full max-w-sm border border-[#30363d] rounded-xl p-8 flex flex-col gap-5 bg-[#161b22]">
          <div className="flex items-end gap-2">
            <span className="text-4xl font-bold text-white">$29</span>
            <span className="text-[#8b949e] mb-1">/month</span>
          </div>
          <p className="text-[#8b949e] text-sm">Everything you need to run prompt experiments in production.</p>
          <ul className="flex flex-col gap-2 text-sm text-[#c9d1d9]">
            <li>✓ Unlimited prompt variants</li>
            <li>✓ Up to 500k proxied requests/mo</li>
            <li>✓ Percentage &amp; segment-based splits</li>
            <li>✓ Latency &amp; quality dashboards</li>
            <li>✓ Webhook &amp; API access</li>
            <li>✓ Email support</li>
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="mt-2 bg-[#58a6ff] text-[#0d1117] font-semibold px-6 py-3 rounded-lg text-center hover:bg-[#79b8ff] transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="flex flex-col gap-6">
        <h2 className="text-2xl font-bold text-white text-center">FAQ</h2>
        <div className="flex flex-col gap-4">
          <div className="border border-[#30363d] rounded-lg p-5 bg-[#161b22]">
            <h3 className="font-semibold text-white mb-2">How does the traffic splitting work?</h3>
            <p className="text-[#8b949e] text-sm">You configure variants with percentage weights or user-segment rules. Our proxy intercepts your LLM API calls and routes each request to the assigned prompt version, logging the result automatically.</p>
          </div>
          <div className="border border-[#30363d] rounded-lg p-5 bg-[#161b22]">
            <h3 className="font-semibold text-white mb-2">Which LLM providers are supported?</h3>
            <p className="text-[#8b949e] text-sm">Any provider with an HTTP API — OpenAI, Anthropic, Mistral, Cohere, and self-hosted models. You just point your existing SDK base URL at our proxy endpoint.</p>
          </div>
          <div className="border border-[#30363d] rounded-lg p-5 bg-[#161b22]">
            <h3 className="font-semibold text-white mb-2">Is my data kept private?</h3>
            <p className="text-[#8b949e] text-sm">Yes. Prompt payloads are never stored beyond the metrics aggregation window. You can also enable zero-log mode to record only latency and outcome signals with no content retention.</p>
          </div>
        </div>
      </section>

      <footer className="text-center text-xs text-[#484f58] pt-4 border-t border-[#21262d]">
        &copy; {new Date().getFullYear()} Prompt A/B Splitter. All rights reserved.
      </footer>
    </main>
  );
}
