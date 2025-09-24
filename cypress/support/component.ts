// ***********************************************************
// This example support/component.ts is processed and
// loaded automatically before your test files.
//
// This is a great place to put global configuration and
// behavior that modifies Cypress.
//
// You can change the location of this file or turn off
// automatically serving support files with the
// 'supportFile' configuration option.
//
// You can read more here:
// https://on.cypress.io/configuration
// ***********************************************************
import './commands'

import { mount } from 'cypress/vue'
import { createMemoryHistory, createRouter } from 'vue-router'
import { createTestingPinia } from '@pinia/testing'
import { ToastService } from 'primevue'


Cypress.Commands.add('mount', (component, options = {}) => {
    // Setup options object
    options.global = options.global || {}
    const testingPinia = createTestingPinia({
        createSpy: cy.stub(),
        fakeApp: true
    })
    Cypress.log({
        message: 'pinia'
    })
    options.global.plugins = options.global.plugins || [{
        install(app) {
            app.use(testingPinia)
            app.use(ToastService)
        }
    }]
    options.global.stubs = options.global.stubs || {}
    options.global.stubs['transition'] = false
    options.global.components = options.global.components || {}

    if (!options.router) {
        options.router = createRouter({
            routes: [],
            history: createMemoryHistory()
        })
    }

    options.global.plugins.push({
        install(app) {
            app.use(options.router)
        }
    })
    return mount(component, options).then(({ wrapper }) => {
        return cy.wrap(wrapper).as('vue')
    })
})

// Example use:
// cy.mount(MyComponent)
