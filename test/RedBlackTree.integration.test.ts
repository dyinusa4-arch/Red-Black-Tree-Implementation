import { Node1 } from "../src/Node1"
import { RedBlackTree } from "../src/RedBlackTree";

/*
* Testing method to ensure properties of Red-Black Trees are satisfied
* after return from a method call.
*/
function validateRedBlackProperties<T>(tree: RedBlackTree<T>, compare: (a: T, b: T ) => number): boolean {
    //Root is black
    let root: Node1<T> | null = tree.rootOfTree();
    if (root !== null && root.color !== "BLACK") {
        return false;
    }

    //Every red node has black children
    if (!hasBlackChildren(root)) {
        return false;
    }

    //Black height property
    if (blackHeight(root) === -1) {
        return false;
    }

    //BST validation
    if (!BSTvalidation(root, compare)) {
        return false;
    }

    return true;
}

/*
* Return false if a node is red and has a red child. Returns
* false otherwise.
*/
function hasBlackChildren<T>(x: Node1<T> | null): boolean {
    if (x === null) {
        return true;
    }

    if (x.color === "RED" && ((x.left !== null && x.left.color === "RED") || (x.right !== null && x.right.color == "RED"))) {
        return false;
    }
    return hasBlackChildren(x.left) && hasBlackChildren(x.right);
}

/*
* Checks the black height property on the tree rooted at x.
* Returns blackHeight if satisfied and -1 otherwise
*/
function blackHeight<T>(x: Node1<T> | null): number {
    let blackCount = 0;

    if (x === null) {
        return 1;
    }

    let leftCount = blackHeight(x.left);
    let rightCount = blackHeight(x.right);

    if (leftCount === -1 || rightCount === -1) {
        return -1;
    }

    if (leftCount != rightCount) {
        return -1
    }

    if (x.color === "BLACK") {
        return leftCount + 1;
    }

    return leftCount;
}

function BSTvalidation<T>(x: Node1<T> | null, compare: (a: T, b: T ) => number, min: T | null = null, max: T | null = null): boolean {
    if (x === null) {
        return true;
    }

    if (min !== null && compare(x.value, min) <= 0) {
        return false;
    }

    if (max !== null && compare(x.value, max) >= 0) {
        return false;
    }

    return BSTvalidation(x.left, compare, min, x.value) && BSTvalidation(x.right, compare, x.value, max);
}

describe("Insertion Integration Tests", () => {
    let tree: RedBlackTree<number>;

    beforeEach(() => {
        tree = new RedBlackTree<number>((a, b) => a - b);
    });

    test("multiple insertions maintain Red-Black Tree properties", () => {
        tree.insert(10);
        expect(validateRedBlackProperties(tree, (a, b) => a - b)).toBe(true);

        tree.insert(20);
        expect(validateRedBlackProperties(tree, (a, b) => a - b)).toBe(true);

        tree.insert(30);
        expect(validateRedBlackProperties(tree, (a, b) => a - b)).toBe(true);

        tree.insert(40);
        expect(validateRedBlackProperties(tree, (a, b) => a - b)).toBe(true);

        tree.insert(50);
        expect(validateRedBlackProperties(tree, (a, b) => a - b)).toBe(true);

        tree.insert(60);
        expect(validateRedBlackProperties(tree, (a, b) => a - b)).toBe(true);

        expect(tree.sizeOfTree()).toBe(6);
        expect(tree.rootOfTree()?.value).toBe(20);
    });
});