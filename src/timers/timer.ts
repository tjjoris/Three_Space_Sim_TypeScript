/*
 * timer.ts
 * @author: Luke Johnson
 * this is a timer, it has a max time, and a current time.
 * it has a reset to reset the timer to max.
 * you can get if the timer is done.
 */

import type Tickable from "../game/tickable";

export default class timer implements Tickable{

    private maxTime: number;
    private currentTime: number;

    constructor (maxTime: number, currentTime: number) {
	this.maxTime = maxTime;
	this.currentTime = currentTime;
    }
    
    public tick(deltaTime: number) {
	this.currentTime -= deltaTime;
    }

    public reset() {
	this.currentTime = this.maxTime;
    }

    public isReady(): boolean {
	if (this.currentTime <= 0) {
	    return true;
	}
	return false;
    }
}
