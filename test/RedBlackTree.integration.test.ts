import { Node1 } from "../src/Node1"
import { RedBlackTree } from "../src/RedBlackTree";

/*
* Testing method to ensure properties of Red-Black Trees are satisfied
* after return from a method call.
*/
function validateRedBlackProperties<T>(tree: RedBlackTree<T>): boolean {
    //Root is black
    let root: Node1<T> | null = tree.rootOfTree();
    if (root !== null && root.color !== "BLACK") {
        return false;
    }
    return true;
}