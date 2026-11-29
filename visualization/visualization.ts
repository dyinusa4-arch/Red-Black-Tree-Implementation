import { RedBlackTree } from "../src/RedBlackTree";
import { Node1 } from "../src/Node1";

const tree = new RedBlackTree<number>((a, b) => a - b);

// Temporary values for testing
tree.insert(30);
tree.insert(10);
tree.insert(20);
tree.insert(40);
tree.insert(50);

console.log(tree.rootOfTree());
tree.inOrderTreeWalk();