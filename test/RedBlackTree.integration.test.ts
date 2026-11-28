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

    //Every red node has black children
    if (!hasBlackChildren) {
        return false;
    }
    return true;
}

function hasBlackChildren(x: Node1<any> | null): boolean {
    if (x === null) {
        return true;
    }

    if (x.color === "RED" && ((x.left !== null && x.left.color === "RED") || (x.right !== null && x.right.color == "RED"))) {
        return false;
    }
    return hasBlackChildren(x.left) && hasBlackChildren(x.right);
}