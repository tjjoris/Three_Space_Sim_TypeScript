/*
 *teamProjectiles.ts
 @author: Luke Johnson
 this stores projectiles for a team.
 it is used by projectile collision checker to get an array of projectile shape objects (contians projectile position, collision radius, and projectile object for a reference).
 it is also called by the ticker to tick all projectiles, telling them to move with the mover and checking their duration, and any other necessary updates.
it will have an add projectile, and kill projectile. add will simply add it to the array. the kill marks it as dead, and it gets pruned after finishing a tick loop.
 */
import type tickable from "../game/tickable";
import Projectile from "../projectiles/projectile";

export default class TeamProjectiles implements tickable {
    private projectiles: Projectile[] = [];

    public addProjectile(projectile: Projectile) {
	this.projectiles.push(projectile);

    }

    public tick(deltaTime: number) {
	deltaTime;
	//loop all projectiles and tick them.
	for (let projectilesIndex = 0; projectilesIndex < this.projectiles.length; projectilesIndex ++) {
	    const projectilesElement = this.projectiles[projectilesIndex];
	console.log("projectile in loop ", projectilesElement);
	    projectilesElement.tick(deltaTime);
	}
	//prune projectiles array of dead projectiles
	for (let projectilesIndex = 0; projectilesIndex < this.projectiles.length; projectilesIndex ++) {
	    const projectilesElement = this.projectiles[projectilesIndex];
	    if (!projectilesElement.isAlive()) {
		this.projectiles.splice(projectilesIndex, 1);	
	    }
	}

    }

}
