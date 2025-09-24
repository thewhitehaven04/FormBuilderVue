import ActionsForm from '../../src/features/formBuilder/ActionsForm.vue'
import { ref } from 'vue'

describe('Actions form', () => {
    it('All 4 options are displayed', () => {
        cy.mount(ActionsForm, {
            global: {
                provide: {
                    'form-builder': {
                        title: 'title',
                        description: 'description',
                        timer: 1000,
                        questions: ref([]),
                        addQuestion: () => {},
                        updateQuestion: () => {},
                        copyQuestion: () => {},
                        removeQuestion: () => {},
                        onFormCreate: () => {},
                        onFormEdit: () => {},
                        onFormDelete: () => {},
                        setFieldValue: () => {},
                    },
                },
            },
        })
        cy.get('button').contains('One-line answer').should('be.visible')
        cy.get('button').contains('Multi-line answer').should('be.visible')
        cy.get('button').contains('Single choice').should('be.visible')
        cy.get('button').contains('Multiple choice').should('be.visible')
    })
})
