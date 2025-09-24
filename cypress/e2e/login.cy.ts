describe('Login form', () => {
    it('passes', () => {
        cy.visit('/')
        cy.get('input[type="email"]').type('divinasctr@gmail.com')
        cy.get('input[type="password"]').type('12345678')

        cy.get('button').first().should('have.text', 'Sign in').click()
        cy.get('h1').first().should('have.text', 'Form Builder')
    })
})
