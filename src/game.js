import kaplay from "kaplay"
import cat from 'url:./0addfd97798b8cb4386776686f369fd2033d0.png'
import fish from 'url:./orig (1).png'
import { createGround, createEnemy, createElevator } from "./modules/world"
import { createPlayer } from "./modules/player"
import caaat from 'url:./i.webp'
import respawn from 'url:./respawn.png'


export const k = kaplay({
    width: 750,
    height: 440,
    background: '#69cb62'
})


k.loadSprite('player', cat)
k.loadSprite('fish', fish)
k.loadSprite('cat_3000_x_mega_ultro', caaat)
k.loadSprite('respawn', respawn)
k.setGravity(1000)

k.scene("start", function () {
    k.add([
        k.text("паркур для начала игры нажмите на пробел", { size: 33 }),
        k.pos(0, 220),

    ])
    k.onKeyDown('space', function () {
        k.go('game')
    })
})

k.scene("win", function () {
    k.add([
        k.sprite('cat_3000_x_mega_ultro'),
        k.scale(0.5),
        k.pos(150, 0),
    ])
    const respawnObj = k.add([
        k.sprite('respawn'),
        k.scale(5),
        k.pos(20, 300),
        k.area(),
        'respawn'
    ])
    k.onClick("respawn", function () {
        k.go('game')
    })
})

k.scene("game", () => {
    const player = createPlayer()
    const elevator = createElevator()
    const enemy = createEnemy()
    createGround()
    player.onCollide('win', function () {
        k.go('win')
    })


    k.onKeyDown('d', function () {
        player.move(200, 0)
        player.flipX = true
    })

    k.onKeyDown('a', function () {
        player.move(-200, 0)
        player.flipX = false

    })

    k.onKeyDown('w', function () {
        if (player.isGrounded()) {
            player.jump(300)
        }
    })

    k.onKeyDown('в', function () {
        player.move(200, 0)
    })

    k.onKeyDown('ф', function () {
        player.move(-200, 0)
    })

    k.onKeyDown('ц', function () {
        if (player.isGrounded()) {
            player.jump(300)
        }
    })


    player.onCollide('enemy', function () {
        player.moveTo(10, 400)
    })



    const button = k.add([
        k.rect(30, 10),
        k.pos(490, 300),
        k.color(199, 0, 255),
        k.body({ isStatic: true }),
        k.area(),
        'button'
    ])

    player.onCollide('button', function () {
        const targetY = 300;
        k.tween(
            elevator.pos.y, // начальная позиция
            targetY, // конечная позиция
            2, // 2 секунды длительность анимации
            function (value) {
                elevator.pos.y = value;
            },
            k.easings.easeInOutCubic
        ).then(() => {
            moveElevator = false;
        });
    })

    let moveElevator = false
    player.onCollide('elevator', function () {
        moveElevator = true
        const targetY = 200;

        console.log(elevator)
        k.tween(
            elevator.pos.y, // начальная позиция
            targetY, // конечная позиция
            2, // 2 секунды длительность анимации
            function (value) {
                elevator.pos.y = value;
            },
            k.easings.easeInOutCubic
        ).then(() => {
            moveElevator = false;
        });
    })
    player.onCollide('fish', function (obj) {
        obj.destroy()
        score += 1
        scoreObj.text = "Score:" + score
    })
    const fish1 = k.add([
        k.sprite('fish'),
        k.pos(458 + 60, 200 - 60),
        k.scale(0.03),
        // k.body({ isStatic: true }),
        k.area(),
        'fish'
    ])
    const fish2 = k.add([
        k.sprite('fish'),
        k.pos(200, 340),
        k.scale(0.03),
        // k.body({ isStatic: true }),
        k.area(),
        'fish'
    ])
    let score = 0
    const scoreObj = k.add([
        text("Score:" + score),
        pos(5, 5),
        { value: 0 },
    ])



    k.add([
        text("Собирай рыб", { size: 12 }),
        pos(200, 320),

        { value: 0 },
    ])



});

k.go('start')