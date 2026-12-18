/*
 * meshDestroyable.ts
 * interface to destroy a mesh, implemented by mesh render rigs.
 */
export default interface MeshDestroyable {
    destroyMesh(): void;
}
