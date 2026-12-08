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

export default class Projectile implements Tickable{
    private damage: number = 10;
    private speed: number = -5;
    private mover: Mover

    public constructor (mover: Mover) {
	this.mover = mover;
	const velocity: THREE.Vector3 = new THREE.Vector3(0,0,this.speed);
	
	this.mover.setVelocity(velocity);
    }

    tick(deltaTime: number) {
	deltaTime;
	this.mover.tick(deltaTime);
    }

    public getDamage():number {
	return this.damage;
    }
}
