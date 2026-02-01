export interface NeedToUseAbilitiesProps {
    canUseAbility: (
        role: string,
        ability: string,
        maxUses?: number
    ) => boolean;

    UseAbility: (
        role: string,
        ability: string
    ) => void;
}