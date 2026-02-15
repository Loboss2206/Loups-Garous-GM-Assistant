import { HEART_BROKEN_EMOJI, HEART_EMOJI, SKULL_EMOJI } from '../../constants';
import { Player } from '../types/Player';
import { Role } from '../types/Role';

type SetPlayers = React.Dispatch<React.SetStateAction<Player[]>>;

export function getAlivePlayers(players: Player[]) {
    return players.filter(p => p.alive);
}

export function getDeadPlayers(players: Player[]) {
    return players.filter(p => !p.alive);
}

export function getLovers(players: Player[]) {
    return players.filter(p => p.lover);
}

export function getAliveRoles(players: Player[]) {
    return [...new Set(getAlivePlayers(players).map(p => p.role))];
}

export function getDeadRoles(players: Player[]) {
    return [...new Set(getDeadPlayers(players).map(p => p.role))];
}

export function getRoleName(roleId: string | null, roles: Role[]) {
    if (!roleId) return '';
    const [role] = roles.filter((r) => r.id === roleId);
    return role?.name;
}

function isPlayer(item: Player | Role): item is Player {
    return 'role' in item;
}

export function getItemDisplay(item: Player | Role, roles: Role[]) {
    if (item && isPlayer(item)) {
        const [role] = roles.filter((r) => r.id === item.role);
        return `${role.emoji} (${getRoleName(item.role, roles)}) ${item.name} ${item.lover ? HEART_EMOJI : ''}`;
    }
    return item.name;
}

export function getPlayerDisplay(player: Player, roles: Role[], roleFirst = false, isDeath = false, inLove = false) {
    const emojis = isDeath ? (inLove ? `${SKULL_EMOJI}${HEART_BROKEN_EMOJI}` : SKULL_EMOJI) : (inLove ? HEART_EMOJI : ``);

    const nameAndRole = roleFirst ?
        `${getRoleName(player.role, roles)} (${player.name})` :
        `${player.name} (${getRoleName(player.role, roles)})`;

    return emojis + ' ' + nameAndRole;
}

export function getNumberOfPlayersInTeam(players: Player[], team: string, roles: Role[]) {
    const rolesOfTeam = roles.filter((r) => r.team === team).map((r) => r.id);
    return players.filter((p) => p.role && rolesOfTeam.includes(p.role)).length;
}

export function killPlayer(setPlayers: SetPlayers, currentDeadList: Player[], player: Player): Player[] {
    if (!player || player.alive === false) return currentDeadList;

    const deadPlayer = { ...player, alive: false };

    setPlayers(prevPlayers =>
        prevPlayers.map(p =>
            p.id === player.id ? deadPlayer : p
        )
    );

    const newDeadList = [...currentDeadList, deadPlayer];

    return newDeadList;
}

export function revivePlayer(setPlayers: SetPlayers, currentDeadList: Player[], player: Player): Player[] {
    if (!player || player.alive == true) return currentDeadList;

    setPlayers(prevPlayers =>
        prevPlayers.map(p =>
            p.id === player.id ? { ...p, alive: true } : p
        )
    );

    const newDeadList = currentDeadList.filter(p => p.id !== player.id);

    return newDeadList;
}