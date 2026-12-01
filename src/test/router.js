// Shared test helper: a real router for mounting components that use
// <router-link> or useRoute() (SiteHeader, AboutSection, WritingSection,
// NoteView, HomeView). Memory history keeps navigation in-memory instead
// of touching the browser URL, which is what we want in a test.
import { createMemoryHistory, createRouter } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import WritingView from '../views/WritingView.vue'
import NoteView from '../views/NoteView.vue'
import AboutView from '../views/AboutView.vue'
import NotFoundView from '../views/NotFoundView.vue'

export function createTestRouter(initialPath = '/') {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/', name: 'home', component: HomeView },
      { path: '/writing', name: 'writing', component: WritingView },
      { path: '/writing/:slug', name: 'note', component: NoteView },
      { path: '/about', name: 'about', component: AboutView },
      { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFoundView },
    ],
  })
  router.push(initialPath)
  return router
}
