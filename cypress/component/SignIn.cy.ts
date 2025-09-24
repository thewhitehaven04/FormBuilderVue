import SignInForm from '../../src/features/app/SignInForm.vue'

describe('SignIn', () => {
    it('Should contain input fields', () => {
        cy.mount(SignInForm)
        cy.get('input[type="password"]').should('be.visible')
        cy.get('input[type="email"]').should('be.visible')
        cy.get('.p-dialog-footer').find('button').contains('Reset').should('be.visible')
        cy.get('.p-dialog-footer').find('button').contains('Sign up').should('be.visible')
    })
})
