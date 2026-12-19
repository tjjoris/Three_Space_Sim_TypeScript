/*
 * gun.ts
 * @Author: Luke Johnson
 * this is the gun class, it spawns projectiles if it is shooting.
 * it stores a blueprint
 * it has a gun positioner where it gets the position of the gun.
 * it has a button, where it gets if the gun is shooting or not.
 * it has a reference to projectile storage which it needs for spawning projectiles.
 */
import GunPositioner from "./gunPositioner";
import ProjectileStorage from "../teams/teamProjectiles";
import RendererRigsStorage from "../renderers/rendererRigsStorage";
import Timer from "../timers/timer";
import ProjectileSpawner from "../projectiles/projectileSpawner";
 
export default class gun {
    private gunPositioner: GunPositioner;
    private projectileStorage: ProjectileStorage;
    private rendererRigsStorage: RendererRigsStorage;
    private gunTimer: Timer;
    private gunTimerMax: number = 10;
    private projectileSpawner: ProjectileSpawner;

    constructor (gunPositioner: GunPositioner, projectileStorage: ProjectileStorage, rendererRigsStorage: RendererRigsStorage, projectileSpawner: ProjectileSpawner) {
	this.gunPositioner = gunPositioner;
	this.projectileStorage = projectileStorage;
	this.rendererRigsStorage = rendererRigsStorage; 
	this.gunTimer = new Timer(2, 0);	
	this.projectileSpawner = projectileSpawner;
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
	console.log("gun ready");
	this.gunTimer.reset();
	this.projectileSpawner.spawnProjectile(this.gunPositioner);
	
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

