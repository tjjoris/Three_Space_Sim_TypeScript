/*
 *lifespan.ts
 @author: Luke Johnson
 this class holds the lifespan of an entity, it stores weather it is dead or alive, and ticks down every frame until it's lifespan runs out, then kills it.
 * it implements, tickable, liveable, and killeable.
 */
import type tickable from "../game/tickable";
import type liveable from "./liveable";
import type killable from "./killable";

export default class Lifespan implements tickable, liveable, killable {
    private durationRemaining: number = 2;
    private alive: boolean = true;

    //tick and count down the duration of the lifespan. call kill if it reaches 0.
    public tick(deltaTime: number) {
	deltaTime;
	this.durationRemaining -= deltaTime;
	if (this.durationRemaining < 0) {
	    this.kill();
	}
    };

    //get alive
   public isAlive(): boolean {
       return this.alive;
   }

   //set alive to false.
   public kill() {
       this.alive = false;
   }
}
