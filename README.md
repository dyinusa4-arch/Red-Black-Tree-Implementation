# Red-Black Tree Implementation
Implementation of the Red-Black Tree data structure in Typescript.

## Design Choice
This project used two classes to implement this data structure: Node1 which held information
about the node like it's value, color, parent, and left and right children and RedBlackTree which 
represented the entire Red-Black tree and it held the root of the tree, as well as a comparator
for how the data in the tree will be sorted as well as all the public methods for this tree.
I used a union type of Node or null for the left, right, root, and parent because it gives us
valuable information about the structure of the tree. For example, if the parent of a node is null,
we know we're at the root, if the root is null, the tree is empty, if a node has a null child, then
we can treat it as it being black, and if a node has null children, then it is a leaf.

## Explanation of Algorithms
Since Red-Black Tree ensures the height of the tree is less than or equal to 2lg(n + 1), all operations
like insertion, deletion, and searching that take O(h) time, perform in O(log(n)) time.

### Insertion
Insertion intially inserts into the tree as if it's a regular BST. First locates parent using locateParent
method, then if the node to be inserted value is less than parent it becomes the left child and right child
if greater and the size of the tree is incremented. InsertFixUp is then called to restore the properties that
may have been violated which is split up into three methods A, B, and C. 
A is called first which is the case where the nodes' parent and auncle are both red. Case A recolors the parent 
and auncle black, colors the grand-parent red, and then repeats the process on the grandparent.
If you're not in case A, B is called within A which handles the case where the auncle is black and the node and
its parent are not the same child (LR or RL). It then performs the appropriate rotation that would make it it's 
now the same right (LL or RR) and then reassigns the pointer to it's parent so that you're now in C and it is called
within B.
C also performs the appropriate rotations and recolorings to satisfy the RB tree properties and after you return from C,
the root is recolored black in case you ever recolored the root red during the fix-up.

### Deletion
Deletion also initially deletes similarly to a BST and uses helper methods like treeMin and transplant to perform the deletion. It then decreases size and calls on deleteFixUp to restore the red-black tree properties that may have been violated.
Delete fix up loops until you're at the root or the node is red and is split in four cases and in each case, we're concerned with the parent of the node, the sibling, the near child of the sibling and the far child of the sibling. You also must determine if the node is a left or right child. The logic for everything is the same, but the lefts and rights swap. This is if the node's a left child:
Case one when the sibling is red. You color the sibling black, the parent red, left rotate on the parent, and update the sibling.
Case two, the sibling is black and both of their children are black. You color the sibling red, and move up one level by updating the node and its parent.
Case three, the sibling is black, the near child is red and the far child is black. Make the near child black, sibling red, rotate on the sibling and then update the sibling so that you're now in case four where the sibling, is black and the far child is red.
In case four, you assign the sibling the same color as the parent and parent black. You then perform a left rotation on the parent.


### Searching
Searching starts at the root and compares the value of the current node with the target value and if it's less, go to the
left, if it's greater go to the right, and if it's equal, you've found the node to return and returns null if no node in
the tree contains that value.

### Traversal
Traversal uses recursion where it goes to the left of the tree and the right and visits every node and prints until it reaches
null.

## Testing
I used both unit and integration testing to ensure each individual method worked as intended as well as the Red-Black tree properties holding true after return from the functions.

### Unit Testing
For all my unit tests, I ensured the functions worked as intended.
For insertion I checked to make sure inserting into a tree
whether it's one node or many increases the size of the tree as expected.
For searching, I searched for the root, leaf, something
in the middle, something not in the tree, and an empty tree and checked to make sure it returned what was expected.
And for deletion, I deleted with only one node in the tree (deleting the root) and deleting from a tree with multiple nodes and ensured the size of the tree decreases as well as the node was successfully removed. 

### Integration Test
For my integration tests, I wanted to ensure the Red-Black tree properties still held true after returning from a function call. I created a helper method, valiadateRedBlackProperties that checks the four main properties and returns true or false if they hold not.
For my insertion tests, I wrote tests cases that trigger all possible cases: a left rotation, right rotation, left-right rotation, right-left rotation, and recoloring with multiple insertions and ensured the properties held after each one.
For my deletion tests, I wrote tests for deleting the root, a leaf, a node with one child, and a node with two children and ensured all properties still held after returning. This the common structural situations you would be in when trying to delete from a BST.