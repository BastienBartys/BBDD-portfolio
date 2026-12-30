<!-- Holoffice case study write-up, shown on /projects/holoffice. -->
<template>
  <div class="cs-card writeup px-5 py-8 sm:px-10 sm:py-12 lg:px-16 lg:py-16">
    <div class="writeup-body mx-auto flex flex-col">
      <section class="content-reveal writeup-section">
        <p class="writeup-eyebrow">Overview</p>
        <h2>How to go from isolated collaboration to collective participation?</h2>
        <p class="writeup-lead">
          Holoffice was originally designed to recreate the feeling of working together remotely through shared digital spaces. While collaboration inside teams worked well, interaction across teams remained limited.
        </p>
      </section>

      <section class="content-reveal writeup-section">
        <p class="writeup-eyebrow">Problem</p>
        <h2>Problem</h2>
        <p>
          The original VR direction was exciting but impractical for the target audience. Heavy headsets and frequent context switching between VR and desktop workflows created friction, limiting adoption. We needed to preserve the immersive vision while making the experience accessible enough for real daily use by distributed teams.
        </p>
      </section>

      <section class="content-reveal writeup-section">
        <h2>Approach</h2>
        <p>
          We reframed the product around one principle: keep the "being together" feeling, remove the hardware burden.
        </p>
        <p>
          My workflow combined product design, UX/UI delivery, and visual communication, with decisions validated directly with the founder and translated quickly into the engineering backlog. The team also dogfooded Holoffice itself for coordination, using tickets and weekly sprints instead of traditional video-call-heavy rituals.
        </p>
      </section>

      <section class="content-reveal writeup-section">
        <p class="writeup-eyebrow">Solution</p>
        <h2>Solution</h2>
        <p>
          The introduction of a new passive feature
        </p>
      </section>

      <section class="content-reveal writeup-section">
        <p class="writeup-eyebrow">Outcome</p>
        <h2>Social behavior first</h2>
        <p>
          The silos merged into a single environment where colleagues from different teams could now feel that they are part of the same company and collaborate with ease.
        </p>
      </section>

      <section class="content-reveal writeup-section">
        <p class="writeup-eyebrow">Reflection</p>
        <h2>Looking back</h2>
        <p>These 3 years working at Holoffice were very intense and full of learnings.</p>
        <p class="writeup-pull">
          Good product ≠ Sellable product
        </p>
        <p>
          We built a product with a clear purpose, but we sold it only to businesses and never built a real sales channel. Good design doesn't sell a product on its own.
        </p>
        <p class="writeup-pull">
          Measure, Document, Leverage
        </p>
        <p>
          My biggest mistake was not measuring and documenting my work enough. Today I set success metrics at the start of a project and keep a record of design decisions.
        </p>
      </section>
    </div>
  </div>
</template>

<style scoped>
/* Readable measure: about 66 characters per line at 17px. */
.writeup-body {
  max-width: 40rem;
}

.writeup-section {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 40px 0;
  border-top: 0.5px solid var(--cs-line, #E6E5E0);
}

.writeup-section:first-child {
  padding-top: 0;
  border-top: 0;
}

.writeup-section:last-child {
  padding-bottom: 0;
}

.writeup-eyebrow {
  font-size: 12px;
  line-height: 16px;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--cs-green, #378137);
}

.writeup-section h2 {
  font-family: "Instrument Serif", serif;
  font-weight: 400;
  font-size: 30px;
  line-height: 36px;
  color: var(--cs-ink, #141414);
  text-wrap: balance;
}

.writeup-section:first-child h2 {
  font-size: 36px;
  line-height: 42px;
}

.writeup-section p:not(.writeup-eyebrow, .writeup-pull) {
  font-size: 16px;
  line-height: 27px;
  color: var(--cs-ink-2, rgba(0, 0, 0, 0.72));
  text-wrap: pretty;
}

.writeup-section p.writeup-lead {
  font-size: 18px;
  line-height: 29px;
  color: var(--cs-ink, #141414);
}

/* Pull quote: the two lessons of the reflection. */
.writeup-pull {
  margin: 12px 0 0;
  padding: 4px 0 4px 18px;
  border-left: 2px solid var(--cs-green, #378137);
  font-family: "Instrument Serif", serif;
  font-size: 26px;
  line-height: 32px;
  color: var(--cs-ink, #141414);
}

@media (min-width: 640px) {
  .writeup-section {
    padding: 48px 0;
  }

  .writeup-section h2 {
    font-size: 34px;
    line-height: 40px;
  }

  .writeup-section:first-child h2 {
    font-size: 44px;
    line-height: 50px;
  }

  .writeup-section p:not(.writeup-eyebrow, .writeup-pull) {
    font-size: 17px;
    line-height: 28px;
  }

  .writeup-section p.writeup-lead {
    font-size: 20px;
    line-height: 31px;
  }

  .writeup-pull {
    font-size: 30px;
    line-height: 36px;
  }
}
</style>
