import { Node1 } from "../src/Node1"
import { RedBlackTree } from "../src/RedBlackTree";

describe("Constructor Test", () => {
    let tree: RedBlackTree<number>;

    beforeEach(() => {
        tree = new RedBlackTree((a, b) => a - b);
    });

    test("constructing a new Red Black tree creates an empty tree", () => {
        expect(tree.rootOfTree()).toBeNull();
        expect(tree.sizeOfTree()).toBe(0);
    });
});

describe("Insertion Tests", () => {
    let tree: RedBlackTree<number>;

    beforeEach(() => {
        tree = new RedBlackTree<number>((a, b) => a - b);
    });

    test("inserting a node increases the tree size", () => {
        tree.insert(10);

        expect(tree.rootOfTree()?.value).toBe(10);
        expect(tree.rootOfTree()?.color).toBe("BLACK");
        expect(tree.sizeOfTree()).toBe(1);
    });

    test("inserting multiple nodes increase tree size", () => {
        tree.insert(10);
        tree.insert(20);
        tree.insert(30);

        expect(tree.sizeOfTree()).toBe(3);
    });
});

describe("Searching Tests", () => {
    let tree: RedBlackTree<number>;

    beforeAll(() => {
        tree = new RedBlackTree((a, b) => a - b);
        tree.insert(10);
        tree.insert(20);
        tree.insert(30);
        tree.insert(40);
        tree.insert(50);
        tree.insert(60);
    });

    test("Searching for the root", () => {
        let x: Node1<number> | null = tree.searchNode(20);
        expect(x?.value).toBe(20);
        expect(tree.sizeOfTree()).toBe(6);
    });

    test("Searching for leaf ndoe", () => {
        let x: Node1<number> | null = tree.searchNode(60);
        expect(x?.value).toBe(60);
        expect(tree.sizeOfTree()).toBe(6);
    });

    test("Searching for node between root and leaf", () => {
        let x: Node1<number> | null = tree.searchNode(40);
        expect(x?.value).toBe(40);
        expect(tree.sizeOfTree()).toBe(6);
    });

    test("Searching for value not in tree", () => {
        let x: Node1<number> | null = tree.searchNode(54);
        expect(x).toBeNull();
        expect(tree.sizeOfTree()).toBe(6);
    });

    test("Searching in an empty tree returns null", () => {
    tree = new RedBlackTree((a, b) => a - b);

    expect(tree.searchNode(10)).toBeNull();
    });
});

describe("Traversal Tests", () => {
    let tree: RedBlackTree<number>;

    beforeEach(() => {
        tree = new RedBlackTree((a, b) => a - b);
    });

    test("Traversal on empty tree", () => {
        tree.inOrderTreeWalk();
    });
});

describe("Deletion Tests", () => {
    let tree: RedBlackTree<number>;

    beforeEach(() => {
        tree = new RedBlackTree((a, b) => a - b);
        tree.insert(10);
    });

    test("Deletion with only one node", () => {
        let x: Node1<number> | null = tree.searchNode(10);
        if (x !== null) {
            tree.delete(x);
        }
        expect(tree.rootOfTree()).toBeNull();
        expect(tree.sizeOfTree()).toBe(0);
    });

    test("Deletion with many nodes", () => {
        tree.insert(20);
        tree.insert(30);
        tree.insert(40);
        tree.insert(50);
        tree.insert(60);

        let x: Node1<number> | null = tree.searchNode(30);
        if (x !== null) {
            tree.delete(x);
        }
        expect(tree.sizeOfTree()).toBe(5);
    });
})