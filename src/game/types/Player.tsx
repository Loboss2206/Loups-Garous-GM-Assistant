export interface Player {
    id: string;
    name: string;
    seat: number;
    role: string | null;
    alive: boolean;
    lover: boolean;
}