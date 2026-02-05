/// <reference types='cypress' />

class GamePage {
    // Common
    nextPhaseButton() {
        return cy.get('#root button.m-auto');
    }

    assertPhaseNameIsGood(phaseName: string) {
        return cy.get('#root h1.text-3xl').should('have.text', phaseName);
    }

    assertTextNoDeaths() {
        return cy.get('#root p.text-gray-500').should('have.text', 'Aucun mort');
    }

    assertListOfItemsIsCorrect(items: string[]) {
        items.forEach(item => {
            cy.contains('#root ul li', item).should('exist');
        });
    }

    chooseItemByName(name: string) {
        return cy.contains('#root div.flex-wrap button', name).click();
    }

    assertItemIsInChoices(name: string) {
        return cy.contains('#root div.flex-wrap button', name).should('exist');
    }

    assertItemIsNotInChoices(name: string) {
        return cy.contains('#root div.flex-wrap button', name).should('not.exist');
    }

    // Werewolves vote
    werewolvesChooseNobody() {
        return cy.contains('#root button', 'Ne tuer personne').click();
    }

    // Village vote
    villageChooseNobody() {
        return cy.contains('#root button', 'Ne voter personne').click();
    }

    // Witch
    assertWitchCanSave() {
        return cy.contains('#root button', 'Sauver').should('exist');
    }

    assertWitchCanPoison() {
        return cy.contains('#root button', 'Ne pas utiliser').should('exist');
    }

    assertWitchCannotSave(text: string) {
        cy.contains('#root button', 'Sauver').should('not.exist');
        cy.get('#root p.text-gray-500')
            .first()
            .should('have.text', text);
    }


    assertWitchCannotPoison(text: string) {
        cy.contains('#root button', 'Ne pas utiliser').should('not.exist');

        cy.get('#root p.text-gray-500').then($els => {
            const index = $els.length > 1 ? 1 : 0;

            cy.wrap($els.eq(index))
                .should('have.text', text);
        });
    }


    witchSaveButton() {
        return cy.contains('#root button', 'Sauver').click();
    }

    witchDontSaveButton() {
        return cy.contains('#root button', 'Ne pas sauver').click();
    }

    witchDontPoisonButton() {
        return cy.contains('#root button', 'Ne pas utiliser').click();
    }

    // Chrono
    assertChronometerIsPresent() {
        return cy.get('#root button.border-gray-700:nth-child(1)').should('have.text', 'Relancer le compteur')
            && cy.contains('#root button.border-gray-700:nth-child(2)', 'Passer directement au vote').should('exist');
    }

    chronometerNextPhaseButton() {
        return cy.get('#root button.border-gray-700:nth-child(2)');
    }
}

export const gamePage = new GamePage();
