class Monster extends Phaser.Scene {
    constructor() {
        super("monsterScene");
        this.my = {sprite: {}};  // Create an object to hold sprite bindings

        //Create constants for the monster location
        this.bodyX = 500;
        this.bodyY = 350;

        this.armX = this.bodyX;
        this.armXOffset = 80;
        this.armY = this.bodyY + 50;

        this.legX = this.bodyX;
        this.legXOffset = 50;
        this.legY = this.bodyY + 125;

        this.eyeX = this.bodyX;
        this.eyeXOffset = 35;
        this.eyeY = this.bodyY - 25;
        this.eyeSize = 45;

        this.mouthX = this.bodyX;
        this.mouthY = this.bodyY + 25;

        this.hornX = this.bodyX;
        this.hornXOffset = 50;
        this.hornY = this.bodyY-90;

        //keys
        this.SKey = null;
        this.FKey = null;
        this.AKey = null;
        this.DKey = null;
        
    }

    // Use preload to load art and sound assets before the scene starts running.
    preload() {
        // Assets from Kenny Assets pack "Monster Builder Pack"
        // https://kenney.nl/assets/monster-builder-pack
        this.load.setPath("./assets/");

        // Load sprite atlas
        this.load.atlasXML("monsterParts", "spritesheet_default.png", "spritesheet_default.xml");
        
        // update instruction text
        document.getElementById('description').innerHTML = '<h2>Monster.js<br>S - smile // F - show fangs<br>A - move left // D - move right</h2>'
    }

    create() {
        let my = this.my;   // create an alias to this.my for readability

        //create keys
        this.SKey = this.input.keyboard.addKey('S');
        this.FKey = this.input.keyboard.addKey('F');;
        this.AKey = this.input.keyboard.addKey('A');;
        this.DKey = this.input.keyboard.addKey('D');;

        // Create the main body sprite
        //
        // this.add.sprite(x,y, "{atlas key name}", "{name of sprite within atlas}")
        //
        // look in spritesheet_default.xml for the individual sprite names
        // You can also download the asset pack and look in the PNG/default folder.

        my.sprite.rightLeg = this.add.sprite(this.legX + this.legXOffset, this.legY, "monsterParts", "leg_redC.png");
        my.sprite.leftLeg = this.add.sprite(this.legX - this.legXOffset, this.legY, "monsterParts", "leg_redC.png");
        my.sprite.leftLeg.flipX = true;

        my.sprite.body = this.add.sprite(this.bodyX, this.bodyY, "monsterParts", "body_redF.png");

        my.sprite.rightArm = this.add.sprite(this.armX + this.armXOffset, this.armY, "monsterParts", "arm_redE.png");
        my.sprite.leftArm = this.add.sprite(this.armX - this.armXOffset, this.armY, "monsterParts", "arm_redE.png");
        my.sprite.leftArm.flipX = true;

        my.sprite.rightEye = this.add.sprite(this.eyeX + this.eyeXOffset, this.eyeY, "monsterParts", "eye_angry_red.png");
        my.sprite.leftEye = this.add.sprite(this.eyeX - this.eyeXOffset, this.eyeY, "monsterParts", "eye_angry_red.png");
        my.sprite.leftEye.flipX = true;
        
        my.sprite.mouthClosed = this.add.sprite(this.mouthX, this.mouthY, "monsterParts", "mouth_closed_happy.png");
        my.sprite.mouthOpen = this.add.sprite(this.mouthX, this.mouthY, "monsterParts", "mouthB.png");
        my.sprite.mouthOpen.visible = false;

        my.sprite.rightHorn = this.add.sprite(this.hornX + this.hornXOffset, this.hornY, "monsterParts", "detail_white_horn_large.png");
        my.sprite.leftHorn = this.add.sprite(this.hornX - this.hornXOffset, this.hornY, "monsterParts", "detail_white_horn_large.png");
        my.sprite.leftHorn.flipX = true;




        
    }

    update() {
        let my = this.my;    // create an alias to this.my for readability

        //polling
        if(this.AKey.isDown){
            //move all sprites left
            for(let sprite in this.my.sprite){
                this.my.sprite[sprite].x--;
            }
        }
        if(this.DKey.isDown){
            //move all sprites right
            for(let sprite in this.my.sprite){
                this.my.sprite[sprite].x++;
            }
        }
        if(Phaser.Input.Keyboard.JustDown(this.SKey)){
            //close mouth
            this.my.sprite.mouthClosed.visible = true;
            this.my.sprite.mouthOpen.visible = false;
        }
        if(Phaser.Input.Keyboard.JustDown(this.FKey)){
            //open mouth and show fangs
            this.my.sprite.mouthClosed.visible = false;
            this.my.sprite.mouthOpen.visible = true;
        }



    }

}