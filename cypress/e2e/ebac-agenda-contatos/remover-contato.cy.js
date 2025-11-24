/// <reference types="cypress" />

describe("Teste para remoção de contato.", () => {
  beforeEach(() => {
    cy.visit("https://ebac-agenda-contatos-tan.vercel.app/");
  });
  it("Deve remover o último contato.", () => {
    cy.get(".sc-gueYoa")
      .its("length")
      .then((initialLength) => {
        cy.get(".sc-gueYoa")
          .last()
          .within(() => {
            cy.get(".delete").click();
          });

        cy.get(".sc-gueYoa").should("have.length", initialLength);
      });
  });
});
