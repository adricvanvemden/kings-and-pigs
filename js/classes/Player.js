class Player extends Sprite {
    constructor({
        collisionBlocks = [],
        imageSrc,
        frameRate,
        animations,
        loop
    }){
        super({ imageSrc, frameRate, animations, loop });
        this.position = {
            x: 0,
            y: 0,
        },

        this.velocity = {
            x: 0,
            y: 0,
        },

        this.sides = {
            left: this.x,
            right: this.x + this.width,
            top: this.y,
            bottom: this.position.y + this.height
        }

        this.gravity = 1;

        this.collisionBlocks = collisionBlocks
    }

    update(){
        // ctx.fillStyle = 'rgba(0, 0, 255, 0.5)';
        // ctx.fillRect(this.position.x, this.position.y, this.width, this.height);
        this.position.x += this.velocity.x;
       
        this.updateHitbox();
        
        this.checkHorizontalCollisions();
        this.applyGravity();

        this.updateHitbox();
       
        // ctx.fillRect(this.hitbox.position.x, this.hitbox.position.y, this.hitbox.width, this.hitbox.height);
        this.checkVerticalCollisions();
    }

    handleInput(keys) {
        if(this.preventInput) return;
        this.stop();
        if(keys.d.pressed){
            this.moveRight();
            this.switchSprite('runRight')
            this.lastDirection = 'right';
        }else if(keys.a.pressed){
            this.moveLeft();
            this.switchSprite('runLeft')
            this.lastDirection = 'left';
        } else if (keys.w.pressed) {
            this.moveUp();
        }else if(keys.s.pressed) {
            this.moveDown();
        } else {
            if(this.lastDirection == 'left'){
                this.switchSprite('idleLeft')
            }else {
                this.switchSprite('idleRight')
            }
        }
    }

    updateHitbox() {
        this.hitbox = {
            position: {
                x: this.position.x + 58,
                y: this.position.y + 34,
            },
            width: 50,
            height: 53,
        }
    }

    applyGravity() {
        this.velocity.y += this.gravity;
        this.position.y += this.velocity.y;
        this.sides.bottom = this.position.y + this.height;
    }

    checkHorizontalCollisions() {
        for (let i = 0; i < this.collisionBlocks.length; i++){
            const collisionBlock = this.collisionBlocks[i];

            // if a collision exits
            if (this.hitbox.position.x <= collisionBlock.position.x + collisionBlock.width &&
                this.hitbox.position.x + this.hitbox.width >= collisionBlock.position.x && 
                this.hitbox.position.y + this.hitbox.height >= collisionBlock.position.y &&
                this.hitbox.position.y <= collisionBlock.position.y + collisionBlock.height){
                if (this.velocity.x < 0) {
                    const offset = this.hitbox.position.x - this.position.x;
                    this.position.x = collisionBlock.position.x + collisionBlock.width  - offset + 0.01;
                    break;
                }

                if (this.velocity.x > 1) {
                    const offset = this.hitbox.position.x - this.position.x + this.hitbox.width;
                    this.position.x = collisionBlock.position.x - offset - 0.01;
                    break;
                }
            }
        }
    }

    checkVerticalCollisions() {
        for (let i = 0; i < this.collisionBlocks.length; i++){
            const collisionBlock = this.collisionBlocks[i];

            // if a collision exits
            if (this.hitbox.position.x <= collisionBlock.position.x + collisionBlock.width &&
                this.hitbox.position.x + this.hitbox.width >= collisionBlock.position.x && 
                this.hitbox.position.y + this.hitbox.height >= collisionBlock.position.y &&
                this.hitbox.position.y <= collisionBlock.position.y + collisionBlock.height){
                if (this.velocity.y < 0) {
                    this.velocity.y = 0;
                    const offset = this.hitbox.position.y - this.position.y;
                    this.position.y = collisionBlock.position.y + collisionBlock.height - offset + 0.01;
                    break;
                }

                if (this.velocity.y > 0 ) {
                    this.velocity.y = 0;
                    const offset = this.hitbox.position.y - this.position.y + this.hitbox.height;
                    this.position.y = collisionBlock.position.y - offset - 0.01;
                    break;
                }
            }
        }
    }

    switchSprite(name) {
        if(this.image == this.animations[name].image) return;
        const animation = this.animations[name];

        this.currentFrame = 0;
        this.image = animation.image;
        this.frameRate = animation.frameRate;
        this.frameBuffer = animation.frameBuffer;
        this.loop = animation.loop;
        this.currentAnimation = animation;
    }


    // Controls

    moveUp(){
        if(this.velocity.y == 0){
            this.velocity.y = -20;
        }
    }

    moveDown(){
        this.velocity.y = 20;
    }

    moveLeft(){
        this.velocity.x = -5;
    }

    moveRight(){
        this.velocity.x = 5;
    }

    stop(){
        this.velocity.x = 0;
    }
}