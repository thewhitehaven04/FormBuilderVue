describe('New form', () => {
    it('Create new form', () => {
        cy.login()
        cy.get('button').contains('New form').click()
        cy.get('button').find('span').contains('Save form').parent().should('be.disabled')

        cy.get('input[placeholder="Title"]').type('Test title')
        cy.get('input[placeholder="Description"]').type('Test description')

        cy.get('button').contains('One-line answer').click()
        cy.get('textarea[name="question"]').type('Question 1')
        cy.get('button').contains('Save form').click()

        cy.get('span').contains('The form has been successfully saved')
    })
})
