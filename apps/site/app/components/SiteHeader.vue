<script setup lang="ts">
const route = useRoute()
const links = [
  { to: '/voices', label: 'Voices' },
  { to: '/settings', label: 'Settings' },
]
</script>

<template>
  <header class="masthead">
    <NuxtLink to="/" class="wordmark" aria-label="Tirunculus, home"
      >tiruncul<span class="accent">us</span></NuxtLink
    >
    <nav aria-label="Main" class="nav">
      <NuxtLink
        v-for="link in links"
        :key="link.to"
        :to="link.to"
        :aria-current="route.path === link.to ? 'page' : undefined"
        >{{ link.label }}</NuxtLink
      >
    </nav>
  </header>
</template>

<style scoped>
/* Follows the header of the mockups in ui/. */
.masthead {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px 32px;
  padding: 28px 0;
  border-bottom: 1px solid var(--rule);
}

.wordmark {
  font-family: var(--font-display);
  font-size: 26px;
  font-weight: 700;
  letter-spacing: -0.03em;
  color: var(--text);
  text-decoration: none;
}

.accent {
  color: var(--accent);
}

.nav {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 28px;
  font-size: 14px;
  font-weight: 500;
}

.nav a {
  padding: 12px 0;
  border-bottom: 2px solid transparent;
  color: var(--muted);
  text-decoration: none;
}

.nav a:hover,
.nav a[aria-current='page'] {
  color: var(--text);
}

.nav a[aria-current='page'] {
  border-bottom-color: var(--accent);
}
</style>
