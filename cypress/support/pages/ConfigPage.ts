/// <reference types='cypress' />

class ConfigPage {
    addPlayerButton() {
        return cy.contains('#root button', 'Ajouter un joueur');
    }

    playerInputs() {
        return cy.get('input[placeholder="Nom du joueur"]');
    }

    rolesButton() {
        return cy.contains('#root button', 'Configuration classique');
    }

    enterNumberOfPlayers(num: number) {
        cy.get('input[placeholder="Ex: 8"]').clear().type(num.toString());
        cy.contains('button', 'Confirmer').click();
    }

    addRoleInPool(roleName: string) {
        cy.contains('button', roleName).click();
    }

    startGameButton() {
        return cy.contains('#root button', 'Commencer la partie');
    }

    confirmButton() {
        return cy.contains('button', 'Confirmer');
    }

    addPlayer(name: string) {
        this.addPlayerButton().click();
        this.playerInputs().last().type(name);
    }

    getPlayerByName(name: string) {
        return this.playerInputs().filter(`:input[value='${name}']`);
    }

    setRoleForPlayer(playerName: string, roleName: string) {
        this.getPlayerByName(playerName)
            .parent()
            .find('select.border')
            .select(roleName);
    }

    changeOption(index: number, toEnable: boolean) {
        if (toEnable) {
            return cy.contains(`div:nth-child(${index}) > div:nth-child(2) > button`, 'ON').click();
        } else {
            return cy.contains(`div:nth-child(${index}) > div:nth-child(2) > button`, 'OFF').click();
        }
    }
}

export const configPage = new ConfigPage();
