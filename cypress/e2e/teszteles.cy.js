const VEGPONT = "https://fakestoreapi.com/products";

const OLDAL = "https://vendavid05.github.io/Fakestore2/";

function betoltTermekek() {
  cy.intercept("GET",VEGPONT).as("getProducts");
  cy.visit(OLDAL);  
  cy.get("#termekek").click();    
}

describe('template spec', () => {
  it('passes', () => {
    cy.visit(OLDAL);
  });
});

describe("termékek lekérése végpontról", () => {
  beforeEach(() => {
    betoltTermekek();   
  });
  it('hálózati válasz',() =>   {
  cy.wait("@getProducts").its("response.statusCode").should("eq",200);
}); 

  it("megjeleníti a termékeket", () => {
    cy.wait("@getProducts");
    cy.get(".card").should("have.length.greaterThan", 0);
  });
});

describe("hibakezelés", () => {
  it("500-as hibaüzenet", () => {
    cy.intercept("GET", VEGPONT, {
      statusCode: 500,
      body: { error: "Internal Server Error" },
    }).as("getProductsError");
    cy.visit(OLDAL);
    cy.get("#termekek").click();
    cy.wait("@getProductsError");
    cy.get(".error-message")
      .should("be.visible")
      .and("contain", "Hiba történt a termékek lekérése során.");
  });

  it("404 esetén is kezelve van a hiba", () => {
  });
  it("hálózati hiba esetén (offline) fallback üzenet", () => {
    
  });
});

