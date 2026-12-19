/*
 * gun.ts
 * @Author: Luke Johnson
 * this is the gun class, it spawns projectiles if it is shooting.
 * it stores a blueprint
 * it has a gun positioner where it gets the position of the gun.
 * it has a button, where it gets if the gun is shooting or not.
 * it has a reference to projectile storage which it needs for spawning projectiles.
 */

import * as THREE from "three";
import GunPositioner from "./gunPositioner";
import TeamProjectiles from "../teams/teamProjectiles";
import RendererRigsStorage from "../renderers/rendererRigsStorage";
import Timer from "../timers/timer";
import ProjectileSpawner from "../projectiles/projectileSpawner";
import ProjectileMeshRig from "../renderers/projectileMeshRig";
import Mover from "../movement/mover";
 
export default class gun {
    private shipMover: Mover;
    private gunPositioner: GunPositioner;
    private teamProjectiles : TeamProjectiles;
    private rendererRigsStorage: RendererRigsStorage;
    private gunTimer: Timer;
    private projectileSpawner: ProjectileSpawner;
    private scene: THREE.Scene;

    constructor (gunPositioner: GunPositioner, teamProjectiles: TeamProjectiles, rendererRigsStorage: RendererRigsStorage, projectileSpawner: ProjectileSpawner, scene: THREE.Scene, shipMover: Mover) {
	this.gunPositioner = gunPositioner;
	this.teamProjectiles = teamProjectiles;
	this.rendererRigsStorage = rendererRigsStorage; 
	this.gunTimer = new Timer(2, 0);	
	this.projectileSpawner = projectileSpawner;
	this.scene = scene;
	this.shipMover = shipMover;
    }

    /*
     * tick
     * if the button is auto aim it checks if it is autoaimable and passes it the proper aim elements.
     * this checks if the button is shooting.
     * it then checks if the gun can shoot.
     * then spwans a projectile.
     */
    tick(deltaTime: number) {
	deltaTime;
	//TODO: AUTO AIM CHECK
	//TODO: BUTTON CHECK
	//TODO: check if gun can shoot
	//check gun timer
	if (!this.gunTimer.isReady()) {
	    this.gunTimer.tick(deltaTime);
	    return;
	}
	this.gunTimer.reset();
	let projectileObj = this.projectileSpawner.spawnProjectile(this.gunPositioner, this.shipMover.getWorldVelocity());
	console.log("ship world velocity for proj ", this.shipMover.getWorldVelocity());
	this.teamProjectiles.addProjectile(projectileObj.projectile);
	let projectileMeshRig = new ProjectileMeshRig(this.scene, projectileObj.projectileMover, projectileObj.projectileMesh, projectileObj.lifespan);
	this.rendererRigsStorage.addProjectileRig(projectileMeshRig);
	this.scene.add(projectileObj.projectileMesh);
	//spawn projectile
	//spawn projectile mover
	//spwan projectile geometry
	//spwan projectile material
	//spawn projectile renderer rig
	//add projectile mesh to scene
	//add projectile mover to projectile storage
	//add projectile mesh rig to render rig storage
	
    }
}

