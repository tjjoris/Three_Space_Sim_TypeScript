/*
 * gunBlueprint.ts
 * @author: Luke Johnson
 * this class stores stats for a gun.
 */

import ProjectileBlueprint from "../projectiles/projectileBlueprint";

export default class GunBluprint {
    private timeBetweenAttacks: number = 1000;
    private projectileBlueprint: ProjectileBlueprint;

    public constructor (projectileBlueprint: ProjectileBlueprint) {
	this.projectileBlueprint = projectileBlueprint;
    }

    public getTimeBetweenAttacks(): number {
	return this.timeBetweenAttacks;
    }

    public getProjectileBlueprint(): ProjectileBlueprint {
	return this.projectileBlueprint;
    }
}


