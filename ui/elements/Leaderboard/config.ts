import { createConfigurable } from '../../config';

export type LeaderboardSlot =
    | 'cell'
    | 'columnHeader'
    | 'description'
    | 'empty'
    | 'entryButton'
    | 'medal'
    | 'name'
    | 'nameCell'
    | 'person'
    | 'personText'
    | 'podium'
    | 'podiumAvatar'
    | 'podiumName'
    | 'podiumPlace'
    | 'podiumScore'
    | 'podiumStep'
    | 'rank'
    | 'rankChange'
    | 'row'
    | 'scoreCell'
    | 'scroll'
    | 'table'
    | 'you';

export const { configure: configureLeaderboard, useSlot: useLeaderboardSlot } =
    createConfigurable<LeaderboardSlot>('Leaderboard');
