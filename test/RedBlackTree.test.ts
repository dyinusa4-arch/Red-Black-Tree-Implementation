import { RedBlackTree } from "../src/RedBlackTree";

describe("RedBlackTree Unit Tests", () => {
    let tree: RedBlackTree<number>;

    beforeEach(() => {
        tree = new RedBlackTree<number>((a, b) => a - b);
    });

    test("inserting a node increases the tree size", () => {
        tree.insert(10);

        expect(tree.sizeOfTree()).toBe(1);
    });
});