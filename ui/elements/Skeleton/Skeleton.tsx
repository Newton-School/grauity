import {
    SkeletonAvatar,
    SkeletonCard,
    SkeletonTableRows,
    SkeletonText,
} from './SkeletonRecipes';
import SkeletonRoot from './SkeletonRoot';

const Skeleton = Object.assign(SkeletonRoot, {
    Text: SkeletonText,
    Avatar: SkeletonAvatar,
    Card: SkeletonCard,
    TableRows: SkeletonTableRows,
});

export default Skeleton;
