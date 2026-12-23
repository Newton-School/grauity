import { GRAUITY_ICONS } from '../../core/icons/iconTypes';

const checkedNames = new Set<string>();

const warnUnknownIcon = (name: string) => {
    if (checkedNames.has(name)) {
        return;
    }
    checkedNames.add(name);
    if (!Object.values<string>(GRAUITY_ICONS).includes(name)) {
        const { warn } = console;
        warn(
            `[grauity] Unknown icon name "${name}". The icon renders nothing.`
        );
    }
};

export default warnUnknownIcon;
