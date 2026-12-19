/*
 * gunPositioner.ts
 * @Author: Luke Johnson
 * this is the positioner for the gun. it stores the ship mover and the gun offset.
 * it is tickable, on tick it moves to the ship position plus offset.
 * it is positionable you can get its position and rotation, which the needs to shoot projectiles, and the gun renderer rig needs.
 */
import * as THREE from "three";
import type Tickable from "../game/tickable";
import Mover from "../movement/mover";


export default class GunPositioner extends THREE.Object3D implements Tickable {
    private shipMover: Mover
    private gunOffset: THREE.Vector3 = new THREE.Vector3(1, 0, 0);

    constructor (shipMover: Mover) {
	super();
	this.shipMover = shipMover;
    }

    tick(deltaTime: number) {
	deltaTime;
	this.position.copy(this.shipMover.position);
	this.quaternion.copy(this.shipMover.quaternion);
	const gunOffsetWithRotation: THREE.Vector3 = this.gunOffset.clone().applyQuaternion(this.shipMover.quaternion);
	this.position.add(gunOffsetWithRotation);
    }
    
}
