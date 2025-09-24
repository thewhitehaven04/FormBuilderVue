import { defineConfig } from 'cypress'

export default defineConfig({
    component: {
        devServer: {
            framework: 'vue',
            bundler: 'vite',
        },
        retries: {
            openMode: 0,
            runMode: 0,
        }
    },

    e2e: {
        setupNodeEvents(on, config) {
            // implement node event listeners here
        },
        baseUrl: 'http://localhost:4173/FormBuilderVue/',
    },
})
