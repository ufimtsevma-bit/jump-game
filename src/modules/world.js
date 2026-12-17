import { k } from '../game.js';

export function createGround() {
     k.add([
        k.rect(10, 80),
        k.pos(70, 400),
        k.color(255, 6, 34),
        k.body({ isStatic: true }),
        k.area()
    ])

    k.add([
        k.rect(750, 10),
        k.pos(0, 430),
        k.color(255, 6, 34),
        k.body({ isStatic: true }),
        k.area()
    ])

    k.add([
        k.rect(10, 100),
        k.pos(130, 380),
        k.color(255, 6, 34),
        k.body({ isStatic: true }),
        k.area()
    ])

    k.add([
        k.rect(10, 100),
        k.pos(270, 380),
        k.color(255, 6, 34),
        k.body({ isStatic: true }),
        k.area()
    ])

    k.add([
        k.rect(10, 10),
        k.pos(260, 400),
        k.color(255, 6, 34),
        k.body({ isStatic: true }),
        k.area()
    ])

     k.add([
        k.rect(10, 100),
        k.pos(290, 370),
        k.color(255, 6, 34),
        k.body({ isStatic: true }),
        k.area()
    ])

    k.add([
        k.rect(10, 100),
        k.pos(320, 360),
        k.color(255, 6, 34),
        k.body({ isStatic: true }),
        k.area()
    ])

    k.add([
        k.rect(10, 100),
        k.pos(350, 350),
        k.color(255, 6, 34),
        k.body({ isStatic: true }),
        k.area()
    ])

    k.add([
        k.rect(10, 100),
        k.pos(380, 340),
        k.color(255, 6, 34),
        k.body({ isStatic: true }),
        k.area()
    ])

    k.add([
        k.rect(30, 10),
        k.pos(410, 340),
        k.color(255, 6, 34),
        k.body({ isStatic: true }),
        k.area()
    ])

    k.add([
        k.rect(30, 10),
        k.pos(460, 300),
        k.color(255, 6, 34),
        k.body({ isStatic: true }),
        k.area(),

    ])

    k.add([
        k.rect(10, 10),
        k.pos(160, 90),
        k.color(255, 255, 0),
        k.body({ isStatic: true }),
        k.area()
    ])

    k.add([
        k.rect(40, 10),
        k.pos(220, 70),
        k.color(255, 255, 0),
        k.area()
    ])
    k.add([
        k.rect(15, 10),
        k.pos(240, 70),
        k.color(255, 255, 0),
        k.body({ isStatic: true }),
        k.area()
    ])

    k.add([
        k.rect(10, 10),
        k.pos(270, 100),
        k.color(255, 255, 0),
        k.body({ isStatic: true }),
        k.area()
    ])

    k.add([
        k.rect(10, 10),
        k.pos(310, 130),
        k.color(255, 255, 0),
        k.body({ isStatic: true }),
        k.area()
    ])

    k.add([
        k.rect(10, 10),
        k.pos(430, 130),
        k.color(255, 255, 0),
        k.body({ isStatic: true }),
        k.area()
    ])

    k.add([
        k.rect(10, 10),
        k.pos(470, 170),
        k.color(255, 255, 0),
        k.body({ isStatic: true }),
        k.area()
    ])
    

    k.add([
        k.rect(50, 10),
        k.pos(70, 70),
        k.color(255, 255, 0),
        k.body({ isStatic: true }),
        k.area(),
        'win'

    ])

    
}

export function createEnemy() {
    const enemy = k.add([
        k.rect(10000, 5),
        k.pos(80, 425),
        k.color(0, 0, 0),
        k.body({ isStatic: true }),
        k.area(),
        'enemy'
    ])
    return enemy;
}


export function createElevator() {
     const elevator = k.add([
        k.rect(30, 10),
        k.pos(520, 300),
        k.color(255, 6, 34),
        k.body({ isStatic: true }),
        k.area(),
        k.animate(),
        'elevator'
    ])
    return elevator
}
