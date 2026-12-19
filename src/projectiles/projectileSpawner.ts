/*
 * projectileSpawner.ts
 * @author: Luke Johnson
 * this is the projectile spawner that guns use.
 * when a projectile is spawned it uses the gun position, the ship velocity, and the projectile blueprint.
 * it returns the projectile, and the projectile mesh renderer.
 */

import * as THREE from 'three';
import GunPositioner from "../guns/gunPositioner";
import Mover from "../movement/mover";
import Lifespan from "../healths/lifespan";
import Projectile from "../projectiles/projectile";

export default class ProjectileSpawner {


    spawnProjectile (gunPositioner: GunPositioner, shipVelocity: THREE.Vector3): { projectile: Projectile, projectileMesh: THREE.Mesh, projectileMover: Mover, lifespan: Lifespan} {
	const projectileGeometry = new THREE.BoxGeometry(0.2, 0.2, 1.2);
	const projectileColour = 0xFF0000;
	const projectileMaterial = new THREE.MeshBasicMaterial({ color: projectileColour });
	const projectileMesh = new THREE.Mesh(projectileGeometry, projectileMaterial);
	projectileMesh.quaternion.copy(gunPositioner.quaternion);
	const projectileMover = new Mover();
	projectileMover.setPosition(gunPositioner.position);
	projectileMover.setQuaternion(gunPositioner.quaternion);
	const projectileVelocity = new THREE.Vector3(0, 0, -5);
	projectileVelocity.add(shipVelocity);
	console.log("vel to set ", projectileVelocity);
	projectileMover.setVelocity(projectileVelocity);
	const lifespan = new Lifespan();
	const projectile = new Projectile(projectileMover, lifespan);
	console.log("proj vel ", projectileMover.getVelocity());
	return { projectile: projectile, projectileMesh: projectileMesh, projectileMover: projectileMover, lifespan: lifespan };
    }
}
