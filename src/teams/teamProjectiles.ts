/*
 *teamProjectiles.ts
 @author: Luke Johnson
 this stores projectiles for a team.
 it is used by projectile collision checker to get an array of projectile shape objects (contians projectile position, collision radius, and projectile object for a reference).
 it is also called by the ticker to tick all projectiles, telling them to move with the mover and checking their duration, and any other necessary updates.
it will have an add projectile, and kill projectile. add will simply add it to the array. the kill marks it as dead, and it gets pruned after finishing a tick loop.
 */
