import * as THREE from 'three';
import type Tickable from '../game/tickable';
import type Positionable from "./positionable";

export default class Mover extends THREE.Object3D implements Tickable, Positionable {
    _rotation: THREE.Vector3;
    _rotationRate: THREE.Vector3;
    _rotationSpeed: THREE.Vector3;

    _velocity: THREE.Vector3;
    _position: THREE.Vector3;


    // private maxVelocity: THREE.Vector3 = new THREE.Vector3(10, 10, 10);

    verticalInversionNum: number;
    constructor() {
        super();
        this._rotation = new THREE.Vector3();
        this._rotationRate = new THREE.Vector3();
        this._rotationSpeed = new THREE.Vector3();

        this._velocity = new THREE.Vector3();
        this._position = new THREE.Vector3();

        //set x rotation rate
        this._rotationRate.x = 0; //radians per second
        this._rotationRate.y = 0;
        this._rotationRate.z = 0;

        //set rotations speed
        this._rotationSpeed.x = 0.5;
        this._rotationSpeed.y = 0.5;
        this._rotationSpeed.z = 0.5;

        this.verticalInversionNum = 1;
	console.log("constructor vel ", this._velocity);
    }

    public setPosition(position: THREE.Vector3) {
	this.position.copy(position);
    }

    public setQuaternion(quaternion: THREE.Quaternion) {
	this.quaternion.copy(quaternion);
    }
    setVelocity(velocity: THREE.Vector3) {
        this._velocity = velocity;
    }

    getWorldVelocity(): THREE.Vector3 {
	return this._velocity.clone().applyQuaternion(this.quaternion);
    }

    getVelocity(): THREE.Vector3 {
	return this._velocity;
    }

    addVelocity(velocity: THREE.Vector3) {
	this._velocity.add(velocity);
    }

    tick(deltaTime: number) {
        //rotate
        this.rotateX(this._rotationRate.x * (deltaTime));
        this.rotateY(this._rotationRate.y * (deltaTime));
        this.rotateZ(this._rotationRate.z * (deltaTime));
        this.translateZ(this._velocity.z * (deltaTime));
        this.translateY(this._velocity.y * (deltaTime));
        this.translateX(this._velocity.x * (deltaTime));
    }

    setRotationRate(value: THREE.Vector3) {
        this._rotationRate = value.clone();
    }

    getPosition(): THREE.Vector3 {
	return this._position;
    }

    getRotation(): THREE.Vector3 {
	return this._rotation;
    }

}
