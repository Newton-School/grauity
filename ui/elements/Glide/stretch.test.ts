import { getStretch, parseInset, stretchAcross, stretchInset } from './stretch';

const animate = jest.fn();

const createElement = () => {
    const element = document.createElement('div');
    document.body.appendChild(element);
    return Object.assign(element, { animate });
};

describe('stretch', () => {
    beforeEach(() => {
        animate.mockReset().mockImplementation(() => ({ cancel: jest.fn() }));
    });

    afterEach(() => {
        document.body.innerHTML = '';
    });

    it('moves the side in front more than the side behind', () => {
        const [, right, , left] = getStretch([0, 100, 0, 0], [0, 0, 0, 100]);
        expect(100 - right).toBeGreaterThan(80);
        expect(left).toBeLessThan(30);
    });

    it.each([
        ['inset(1px 2px 3px 4px round 8px)', [1, 2, 3, 4]],
        ['inset(5px)', [5, 5, 5, 5]],
        ['inset(5px 6px)', [5, 6, 5, 6]],
        ['none', null],
        ['', null],
    ])('reads %p', (clipPath, inset) => {
        expect(parseInset(clipPath)).toEqual(inset);
    });

    it('stops the animation that runs before it starts a new one', () => {
        const element = createElement();
        const toClipPath = (inset: number[]) => `inset(${inset.join('px ')}px)`;
        stretchInset(element, [0, 60, 0, 0], [0, 0, 0, 60], toClipPath);
        stretchInset(element, [0, 0, 0, 60], [0, 60, 0, 0], toClipPath);
        expect(animate).toHaveBeenCalledTimes(2);
        expect(animate.mock.results[0].value.cancel).toHaveBeenCalledTimes(1);
        const [frames] = animate.mock.calls[1];
        expect(frames[2].clipPath).toBe('inset(0px 60px 0px 0px)');
    });

    it('moves across steps and stays still on the same step', () => {
        const element = createElement();
        stretchAcross(element, 1, 1);
        expect(animate).not.toHaveBeenCalled();
        stretchAcross(element, 0, 2);
        const [frames] = animate.mock.calls[0];
        expect(frames[0].transform).toBe('translateX(0%)');
        expect(frames[2].transform).toBe('translateX(200%)');
    });

    it('does not move when the user asks for less motion', () => {
        const element = createElement();
        element.style.setProperty('--motion-distance-4px', '0px');
        stretchAcross(element, 0, 2);
        stretchInset(element, [0, 0, 0, 0], [0, 0, 0, 9], () => '');
        expect(animate).not.toHaveBeenCalled();
    });
});
