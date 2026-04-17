class Monster extends Phaser.Scene {
    constructor() {
        super("monsterScene");
        this.my = {sprite: {}};  // Create an object to hold sprite bindings

        //Create constants for the monster location
        this.bodyX = 300;
        this.bodyY = 350;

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
        my.sprite.body = this.add.sprite(this.bodyX, this.bodyY, "monsterParts", "body_greenD.png");

        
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



    }

}