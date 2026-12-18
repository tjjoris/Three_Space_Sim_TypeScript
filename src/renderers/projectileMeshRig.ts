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
import type MeshDestroyable from "./meshDestroyable";

export default class ProjectileMeshRig implements Tickable, MeshDestroyable{
    private mover: Mover
    private mesh: THREE.Mesh;
    private lifespan: Lifespan;
    private scene: THREE.Scene;

    public constructor (scene: THREE.Scene, mover: Mover, mesh: THREE.Mesh, lifespan: Lifespan) {
	this.mover = mover;
	this.mesh= mesh;
	this.lifespan = lifespan;
	this.scene = scene;

    }

    public tick(deltaTime:number) {
	deltaTime;
	this.mesh.position.copy(this.mover.position);
    }

    public isAlive(): boolean {
	return this.lifespan.isAlive();
    }

    /*
     *dispose of the mesh from the scene.
     */
    public destroyMesh() {
	console.log("destory mesh");
	//remove mesh from scene
	this.scene.remove(this.mesh);
	//dispose geometry
	this.mesh.geometry.dispose();
	//dispose mesh if it is an array or single element
	if (Array.isArray(this.mesh.material)) {
	    this.mesh.material.forEach(material => material.dispose());
	} else {
	    this.mesh.material.dispose();
	}

    }
}
