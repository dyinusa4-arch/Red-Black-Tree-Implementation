/*
* Node1 represents a singular element of the entire red black tree.
*/
//every node has left, right and parent node, as well
//as color and their value.
class Node1 {
    //initialize pointers to null
    //and set new node color initally
    //to red before insertion
    constructor(value) {
        this.value = value;
        this.left = null;
        this.right = null;
        this.parent = null;
        this.color = "RED";
    }
}
