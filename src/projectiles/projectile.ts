/*
 * projectile.ts
 * @author: Luke Johnson
 * this is the class for the projectile which guns shoot.
 * it stores a mover, and a geometry mesh
 * also stores projectile stats including damage.
 * it has a tick function which goes to the mover.
 * it has a kill function for when the projectile gets removed.
 * it has a getPos function needed by the ProjectileCollisionChecker.
 */

import type Tickable from "../game/tickable";
import Mover from '../movement/mover';
import * as THREE from 'three';
import Lifespan from "../healths/lifespan";
import type Killable from "../healths/killable";

export default class Projectile implements Tickable, Killable {
    private damage: number = 10;
    private mover: Mover
    private lifespan: Lifespan;

    public constructor (mover: Mover, lifespan: Lifespan) {
	this.mover = mover;
	this.lifespan = lifespan;
	
    }

    tick(deltaTime: number) {
	deltaTime;
	this.mover.tick(deltaTime);
	this.lifespan.tick(deltaTime);
    }

    public getDamage():number {
	return this.damage;
    }

    public isAlive(): boolean {
	return this.lifespan.isAlive();
    }

    public kill() {
	this.lifespan.kill();
    }

}
