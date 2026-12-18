/*
 *lifespan.ts
 @author: Luke Johnson
 this class holds the lifespan of an entity, it stores weather it is dead or alive, and ticks down every frame until it's lifespan runs out, then kills it.
 * it implements, tickable, liveable, aliveable, and killeable.
 */
import type Tickable from "../game/tickable";
import type Liveable from "./liveable";
import type Killable from "./killable";
import type Aliveable from "./aliveable";

export default class Lifespan implements Tickable, Liveable, Killable, Aliveable {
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
