describe('template spec', () => { 
  it('passes', () => { 
    cy.visit('http://127.0.0.1:5500/index.html') 
    cy.get('body').should('be.visible'); 
    cy.get('#btn-finalizar').click() 
    cy.get('#input-nome').type('text')

    cy.get('#feminino').check();
    cy.get('#feminino').should('be.checked');
    }) 
  })

  it('Selecionar estado', () => { 
    cy.visit('http://127.0.0.1:5500/index.html') 
    cy.get ('#outro').check()
    cy.get ('#outro').should('be.checked')
 }) 
