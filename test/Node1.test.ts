import { Node1 } from "../src/Node1";

describe("Node1", () => {
    test("creates a node correctly", () => {
        const node = new Node1<number>(10);

        expect(node.value).toBe(10);
        expect(node.color).toBe("RED");
        expect(node.left).toBeNull();
        expect(node.right).toBeNull();
        expect(node.parent).toBeNull();
    });
});