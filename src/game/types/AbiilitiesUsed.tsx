interface RoleAbilities {
    [ability: string]: number;
}

export interface AbilitiesUsed {
    [role: string]: RoleAbilities;
}