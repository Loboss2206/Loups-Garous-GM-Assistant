import { Role } from '../types/Role';

export function get2CardsForThief(rolesPool: Role[]) {
    const duplicatedRoles = rolesPool.flatMap(role =>
        Array(role.quantity).fill({ ...role })
    );
    const cardsToReturn = duplicatedRoles.sort(() => Math.random() - 0.5).slice(0, 2);

    return cardsToReturn;
}


