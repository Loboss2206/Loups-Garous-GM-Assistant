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

    addRoleInPool(roleName: string) {
        cy.contains('button', roleName).click();
    }

    nextButton() {
        return cy.get('#root button.bg-green-600.rounded');
    }

    startGameButton() {
        return cy.get('#root button.border.bg-green-600');
    }

    confirmButton() {
        return cy.get('#root div.justify-end button.rounded.text-white');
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
            return cy.get(`#root div:nth-child(${index}) > div:nth-child(2) > button.bg-gray-300`).click();
        }
        else {
            return cy.get(`#root div:nth-child(${index}) > div:nth-child(2) > button.text-black`).click();
        }
    }
}

export const configPage = new ConfigPage();
