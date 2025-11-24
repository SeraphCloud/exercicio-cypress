/// <reference types="cypress" />

describe("Testes para edição de contatos.", () => {
  beforeEach(() => {
    cy.visit("https://ebac-agenda-contatos-tan.vercel.app/");
  });

  it("Deve alterar o primeiro corretamente.", () => {
    cy.get(":nth-child(2) > .sc-gueYoa > .edit").click();
    cy.get('[type="text"]').clear().type("Victor");
    cy.get('[type="email"]').clear().type("victor@teste.com.br");
    cy.get('[type="tel"]').clear().type("118592758");
    cy.get(".alterar").click();
    cy.get(":nth-child(2) > .sc-dmqHEX > .sc-eDDNvR > :nth-child(1)").should(
      "have.text",
      "Victor"
    );
  });
});
