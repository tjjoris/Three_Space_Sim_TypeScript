/*
 * projectileMeshRig.ts
 * @author: Luke Johnson
 * this class is the projectile mesh rig desinged to render the movement of the projectile based on the movers position.
 * it is seperate from the projectile and mover so it's tick can happen seperately.
 */

import type Tickable from "../game/tickable"
import Mover from "../movement/mover";
import * as THREE from 'three';
import Lifespan from "../healths/lifespan";

export default class ProjectileMeshRig implements Tickable{
    private mover: Mover
    private mesh: THREE.Mesh;
    private lifespan: Lifespan;

    public constructor (mover: Mover, mesh: THREE.Mesh, lifespan: Lifespan) {
	this.mover = mover;
	this.mesh= mesh;
	this.lifespan = lifespan;

    }

    public tick(deltaTime:number) {
	deltaTime;
	this.mesh.position.copy(this.mover.position);
    }

    public isAlive(): boolean {
	return this.lifespan.isAlive();
    }
}
