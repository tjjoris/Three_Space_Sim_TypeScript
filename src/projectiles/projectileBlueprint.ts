export default class ProjectileBlueprint {
    private damage: number = 10;
    private length: number = 10;
    private width: number = 2;
    private colour: number = 0x00FF00;
    private duration: number = 100

    public getDamage(): number {
	return this.damage;
    }
    public getLength(): number {
	return this.length;
    }
    public getWidth(): number {
	return this.width;
    }
    public getColour(): number {
	return this.colour;
    }
    pulblic getDuration(): number {
	return this.duration;
    }
}
