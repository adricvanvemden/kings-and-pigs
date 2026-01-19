const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

canvas.width = 64 * 16; // 1024
canvas.height = 64 * 9; // 576

let parsedCollisions, collisionBlocks, backgroundLevel, doors;

const player = new Player({
    imageSrc: 'images/king/idle.png',
    frameRate: 11,
    animations: {
        idleRight: {
            imageSrc: 'images/king/idle.png',
            frameRate: 11,
            frameBuffer: 2,
            loop: true,
        },
        idleLeft: {
            imageSrc: 'images/king/idleLeft.png',
            frameRate: 11,
            frameBuffer: 2,
            loop: true,
        },
        runRight: {
            imageSrc: 'images/king/runRight.png',
            frameRate: 8,
            frameBuffer: 4,
            loop: true,
        },
        runLeft: {
            imageSrc: 'images/king/runLeft.png',
            frameRate: 8,
            frameBuffer: 4,
            loop: true,
        },
        enterDoor: {
            imageSrc: 'images/king/enterDoor.png',
            frameRate: 8,
            frameBuffer: 4,
            loop: false,
            onComplete: () => gsap.to(overlay, {opacity: 1, onComplete: () => {
                level++; 
                if (level > 3) level = 1;
                levels[level].init();
                player.switchSprite('idleRight');
                player.preventInput = false;
                gsap.to(overlay, {opacity: 0})
            }})
            
        },
    },
});

let level = 1;
let levels = {
    1 : {
        init : () => {
            parsedCollisions = collisionsLevel1.parse2D();
            collisionBlocks = parsedCollisions.createObjectsFrom2D();
            player.collisionBlocks = collisionBlocks;
            player.position.x = 200;
            player.position.y = 200;

            if(player.currentAnimation){
                player.currentAnimation.isActive = false;
            }

            backgroundLevel = new Sprite({
                position:{
                    x: 0,
                    y: 0,
                },
                imageSrc: 'images/backgroundLevel1.png',
            });
            doors = [
                new Sprite({
                    position:{
                        x: 767,
                        y: 270,
                    },
                    imageSrc: 'images/doorOpen.png',
                    frameRate: 5,
                    frameBuffer: 5,
                    loop: false,
                    autoPlay: false,
                })
            ]
        }
    },
    2 : {
        init : () => {
            parsedCollisions = collisionsLevel2.parse2D();
            collisionBlocks = parsedCollisions.createObjectsFrom2D();
            player.collisionBlocks = collisionBlocks;
            player.position.x = 96;
            player.position.y = 140;

            if(player.currentAnimation){
                player.currentAnimation.isActive = false;
            }

            backgroundLevel = new Sprite({
                position:{
                    x: 0,
                    y: 0,
                },
                imageSrc: 'images/backgroundLevel2.png',
            });
            doors = [
                new Sprite({
                    position:{
                        x: 772,
                        y: 336,
                    },
                    imageSrc: 'images/doorOpen.png',
                    frameRate: 5,
                    frameBuffer: 5,
                    loop: false,
                    autoPlay: false,
                })
            ]
        }
    },
    3 : {
        init : () => {
            parsedCollisions = collisionsLevel3.parse2D();
            collisionBlocks = parsedCollisions.createObjectsFrom2D();
            player.collisionBlocks = collisionBlocks;
            player.position.x = 750;
            player.position.y = 230;

            if(player.currentAnimation){
                player.currentAnimation.isActive = false;
            }
            
            backgroundLevel = new Sprite({
                position:{
                    x: 0,
                    y: 0,
                },
                imageSrc: 'images/backgroundLevel3.png',
            });
            doors = [
                new Sprite({
                    position:{
                        x: 176,
                        y: 335,
                    },
                    imageSrc: 'images/doorOpen.png',
                    frameRate: 5,
                    frameBuffer: 5,
                    loop: false,
                    autoPlay: false,
                })
            ]
        }
    }
}

const keys = {
    w: {
        pressed: false,
        released: true,
    },
    a: {
        pressed: false,
        released: true,
    },
    s: {
        pressed: false,
        released: true,
    },
    d: {
        pressed: false,
        released: true,
    },
    space: {
        pressed: false,
        released: true,
    },
}

const overlay = {
    opacity: 0
}

// animation loop
function animate() {
    window.requestAnimationFrame(animate);
    ctx.clearRect(0, 0, canvas.width, canvas.height); // clears canvas otherwise old drawings are visible

    backgroundLevel.draw();
    // collisionBlocks.forEach(collisionBlock => collisionBlock.draw());

    doors.forEach(door => door.draw());



    player.handleInput(keys);
    player.draw();
    player.update();


    ctx.save();
    ctx.globalAlpha = overlay.opacity;
    ctx.fillStyle = 'black';
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    ctx.restore();

}

levels[level].init();
animate();


