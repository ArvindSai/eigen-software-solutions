<script setup>
import HeroSection from '../components/HeroSection.vue'
import CapabilitiesSection from '../components/CapabilitiesSection.vue'
import ProofSection from '../components/ProofSection.vue'
import ModelSection from '../components/ModelSection.vue'
import StartSection from '../components/StartSection.vue'
</script>

<template>
  <!--
    Home page: every section that stays on the single landing page.
    Writing moved to /writing; About lands on /about.
    Declutter 2026-11-28: Systems demo removed — simulated trace that
    repeated the Proof cases. Restorable from git history.
  -->
  <section id="hero" aria-label="Hero"><HeroSection /></section>
  <section id="capabilities" aria-label="Capabilities"><CapabilitiesSection /></section>
  <section id="proof" aria-label="Case studies"><ProofSection /></section>
  <section id="model" aria-label="Model"><ModelSection /></section>
  <section id="start" aria-label="Start"><StartSection /></section>
</template>
