/*
 * positionable.ts
 * the positioner interface, used to get the position and rotation of an element.
 */

import * as THREE from 'three' 

export default interface Positionable {
    getPosition(): THREE.Vector3;
    getRotation(): THREE.Vector3;
}
