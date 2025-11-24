/// <reference types="cypress" />

describe("Testes para inclusão de contatos.", () => {
  beforeEach(() => {
    cy.visit("https://ebac-agenda-contatos-tan.vercel.app/");
  });

  it("Deve adicionar um contato.", () => {
    cy.get("input[type=text]").type("Teste");
    cy.get("input[type=email]").type("teste@teste.com.br");
    cy.get("input[type=tel]").type("12345678");
    cy.get(".adicionar").click();
    cy.get(":nth-child(3) > .sc-dmqHEX > .sc-eDDNvR > :nth-child(3)").should(
      "have.text",
      "teste@teste.com.br"
    );
  });
});
