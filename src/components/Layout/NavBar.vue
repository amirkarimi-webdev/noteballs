<template>
  <nav class="navbar has-background-success" role="navigation" aria-label="main navigation">
    <div class="div container is-max-desktop px-2">
      <div class="navbar-brand">
        <div class="navbar-item is-size-4 has-text-white is-family-monospace">Noteballs</div>

        <a
          role="button"
          @click.prevent="showMobileNav = !showMobileNav"
          class="navbar-burger has-text-white"
          :class="{ 'is-active': showMobileNav }"
          aria-label="menu"
          aria-expanded="false"
          data-target="navbarBasicExample"
          ref="navbarBurgerRef"
        >
          <span aria-hidden="true"></span>
          <span aria-hidden="true"></span>
          <span aria-hidden="true"></span>
          <span aria-hidden="true"></span>
        </a>
      </div>

      <div
        id="navbarBasicExample"
        ref="navbarMenuRef"
        class="navbar-menu"
        :class="{ 'is-active': showMobileNav }"
      >
        <div class="navbar-start">
          <div v-if="storeAuth.user" class="navbar-item m-2">
            <button @click="logout" class="button is-small">
              Logout
              <span class="has-text-grey-light is-size-7">
                ({{ storeAuth.user.email.split('@')[0] }})
              </span>
            </button>
          </div>
          <router-link
            v-else
            @click="showMobileNav = false"
            :to="{ name: 'auth' }"
            class="button is-size-7 m-3"
          >
            Login / Register
          </router-link>
        </div>

        <div class="navbar-end">
          <RouterLink
            @click="showMobileNav = false"
            :to="{ name: 'notes' }"
            class="navbar-item"
            active-class="is-active has-background-white has-text-success"
          >
            Notes
          </RouterLink>

          <RouterLink
            @click="showMobileNav = false"
            to="/stats"
            class="navbar-item"
            active-class="is-active has-background-white has-text-success"
          >
            Stats
          </RouterLink>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
/*
    imports
*/

import { ref } from 'vue'
import { onClickOutside } from '@vueuse/core'
import { useStoreAuth } from '@/stores/storeAuth'
import router from '@/router'

const storeAuth = useStoreAuth()

/*
    mobile nav
*/

const showMobileNav = ref(false)

/*
  click outside to close
*/
const navbarMenuRef = ref(null)
const navbarBurgerRef = ref(null)
onClickOutside(
  navbarMenuRef,
  () => {
    showMobileNav.value = false
  },
  {
    ignore: [navbarBurgerRef],
  },
)

// logout
const logout = async () => {
  showMobileNav.value = false
  try {
    await storeAuth.logout()
    router.push({ name: 'auth' })
  } catch (err) {
    console.error('Logout failed:', err)
  }
}
</script>

<style scoped>
@media (max-width: 1023px) {
  .navbar-menu {
    position: absolute;
    top: 100%;
    left: 0;
    width: 100%;
    background: #48c774; /* هم‌رنگ navbar */
    z-index: 1000;
  }
  .navbar-item {
    padding: 0.75rem 1rem;
  }
}
.navbar-item.is-active {
  font-weight: bold;
}
</style>
