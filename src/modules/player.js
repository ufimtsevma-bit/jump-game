import { k } from '../game.js';

export function createPlayer() {
    const player = k.add([
        k.sprite('player'),
        k.scale(0.02),
        k.pos(20,300),
        k.body(),
        k.area()
    ])
    return player
}