<template>
  <div class="capabilities section">
    <div class="container">
      <p class="section-label">01 // Capabilities</p>

      <h2 class="capabilities-title">Four ways I use AI to improve your business.</h2>

      <p class="capabilities-intro">
        I build working software into your business — not demos. You own
        the tests, monitoring and documentation.
      </p>

      <div class="capabilities-grid">
        <article class="capability">
          <p class="capability-index" aria-hidden="true">01</p>
          <h3 class="capability-title">Agents that do the work</h3>
          <p class="capability-body">
            An agent that handles the repetitive work — triaging customer
            messages, drafting replies, chasing approvals — with a human in
            the loop where it counts. Your team handles only the exceptions.
          </p>
        </article>

        <article class="capability">
          <p class="capability-index" aria-hidden="true">02</p>
          <h3 class="capability-title">AI wired into your tools</h3>
          <p class="capability-body">
            I connect AI to the systems you already run — your CRM, help
            centre, finance tools — so work flows without retyping, with
            dry-run modes and a full trace of every action.
          </p>
        </article>

        <article class="capability">
          <p class="capability-index" aria-hidden="true">03</p>
          <h3 class="capability-title">Answers from your own documents</h3>
          <p class="capability-body">
            Search and Q&amp;A over your internal documents, grounded in
            your sources and permission-aware, so your team gets a cited
            answer in seconds instead of hunting through files.
          </p>
        </article>

        <article class="capability">
          <p class="capability-index" aria-hidden="true">04</p>
          <h3 class="capability-title">Products, prototype to production</h3>
          <p class="capability-body">
            A new tool your customers or team can actually use — from first
            prototype to production handover, tested and monitored.
          </p>
        </article>
      </div>
    </div>
  </div>
</template>

<style scoped>
.capabilities {
  border-bottom: 1px solid var(--border);
}

.capabilities-title {
  margin: 16px 0 16px;
  max-width: 720px;
  font-size: clamp(1.75rem, 4vw, 2.5rem);
  line-height: 1.15;
  letter-spacing: -0.02em;
  font-weight: 700;
}

.capabilities-intro {
  margin: 0 0 40px;
  max-width: 720px;
  font-size: 17px;
  line-height: 1.65;
  color: var(--muted);
}

.capabilities-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.capability {
  padding: 28px;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--surface);
}

.capability-index {
  margin: 0 0 16px;
  font-family: var(--font-mono);
  font-size: 13px;
  letter-spacing: 0.08em;
  color: var(--accent);
}

.capability-title {
  margin: 0 0 10px;
  font-size: 19px;
  line-height: 1.3;
  font-weight: 650;
}

.capability-body {
  margin: 0 0 20px;
  font-size: 15px;
  line-height: 1.65;
  color: var(--muted);
}

@media (max-width: 760px) {
  .capabilities-grid { grid-template-columns: 1fr; }
  .capability { padding: 24px; }
}
</style>
