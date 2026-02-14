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
          <button v-if="storeAuth.user" @click="logout" class="button is-small is-info m-2">
            Log Out {{ storeAuth.user.email }}
          </button>
          <router-link
            v-else
            @click="showMobileNav = false"
            to="/auth"
            class="button is-small is-info m-2"
          >
            login / register
          </router-link>
        </div>
        <div class="navbar-end">
          <RouterLink
            @click="showMobileNav = false"
            to="/"
            class="navbar-item"
            active-class="is-active has-background-white"
          >
            Notes
          </RouterLink>

          <RouterLink
            @click="showMobileNav = false"
            to="/stats"
            class="navbar-item"
            active-class="is-active has-background-white"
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
  await storeAuth.logout()
  router.push('/auth')
}
</script>

<style scoped>
@media (max-width: 1023px) {
  .navbar-menu {
    position: absolute;
    left: 0;
    width: 100%;
  }
}
</style>
