/*
 * killable.ts
 * @author: Luke Johnson
 * the interface for telling this class it needs to be killed. 
 */

export default interface Killable {
    kill(): void;
}
