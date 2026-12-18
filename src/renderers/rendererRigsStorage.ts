/*
 * rendererRigsStorage
 * @author: Luke Johnson
 * this class ticks all renderer rigs.
 * it stores them all and adds and removes them.
 */

import ProjectileMeshRig from "./projectileMeshRig";
import type Tickable from "../game/tickable";
export default class RendererRigsStorage implements Tickable{
    
    private cameraRigs: Tickable[] = [];
    private projectileRigs: ProjectileMeshRig[] = [];

    
    /*
     * add a proejectile rig
     */
    public addProjectileRig(projectileRig: ProjectileMeshRig) {
	this.projectileRigs.push(projectileRig);
    }

    /*
     * add a camera rig
     */
    public addCameraRig(cameraRig: Tickable) {
	this.cameraRigs.push(cameraRig);
    }

    /*
     * tick all rigs.
     */
    public tick(deltaTime: number) {
	//tick camera rigs.
	for (let cameraRigsIndex = 0; cameraRigsIndex < this.cameraRigs.length; cameraRigsIndex ++) {
	    const cameraRig = this.cameraRigs[cameraRigsIndex];
	    cameraRig.tick(deltaTime);
	}
	console.log("lenght ", this.projectileRigs.length);
	//tick projectile rigs.
	for (let projectileRigsIndex = 0; projectileRigsIndex < this.projectileRigs.length; projectileRigsIndex ++) {
	    const projectileRig = this.projectileRigs[projectileRigsIndex];
	    projectileRig.tick(deltaTime);
	}
	//destroy and purge projectile rigs.
	for (let projectileRigsIndex = 0; projectileRigsIndex < this.projectileRigs.length; projectileRigsIndex ++) {
	    const projectileRig: ProjectileMeshRig = this.projectileRigs[projectileRigsIndex];
	    if (!projectileRig.isAlive()) {
		//destroy renderers.
		projectileRig.destroyMesh();
		//remove projectile rig from array.
		this.projectileRigs.splice(projectileRigsIndex, 1);
	    }
	}
    }
}
