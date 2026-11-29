import { RedBlackTree } from "../src/RedBlackTree";
import { Node1 } from "../src/Node1";

const tree = new RedBlackTree<number>((a, b) => a - b);

// Temporary values for testing
tree.insert(30);
tree.insert(10);
tree.insert(20);
tree.insert(40);
tree.insert(50);

const root = tree.rootOfTree();

const svg = document.querySelector<SVGSVGElement>("#tree-display");

if (svg === null) {
    throw new Error("Could not find SVG element.");
}


const width = 800;
const height = 400;

svg.setAttribute("viewBox", `0 0 ${width} ${height}`);

function drawNode(node: Node1<number>, x: number, y: number) {
    // Create cirle
    const circle = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "circle"
    );

    // Set the circle's position and size
    circle.setAttribute("cx", x.toString());
    circle.setAttribute("cy", y.toString());
    circle.setAttribute("r", "20");

    // Set the circle's color based on the node's color
    circle.setAttribute(
        "fill",
        node.color === "RED" ? "#d62828" : "#222222"
    );

    if (svg === null) {
    throw new Error("Could not find SVG element.");
    }

    // Add the circle to the SVG
    svg.appendChild(circle);

    // Create text to display the node's value
    const text = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "text"
    );

    text.setAttribute("x", x.toString());
    text.setAttribute("y", y.toString());
    text.setAttribute("text-anchor", "middle");
    text.setAttribute("dominant-baseline", "middle");
    text.setAttribute("fill", "white");

    text.textContent = node.value.toString();

    svg.appendChild(text);
}


function displayNodes(node: Node1<number> | null, x: number, y: number, isLeftChild: boolean | null = null) {
    if (node === null) {
        return;
    }

    //creates connection lines
    if (isLeftChild !== null) {
    const parentX = isLeftChild ? x + 100 : x - 100;
    const parentY = y - 50;

    const line = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "line"
    );

    line.setAttribute("x1", parentX.toString());
    line.setAttribute("y1", parentY.toString());
    line.setAttribute("x2", x.toString());
    line.setAttribute("y2", y.toString());

    line.setAttribute("stroke", "#555555");
    line.setAttribute("stroke-width", "2");

    if (svg === null) {
        throw new Error("Could not find SVG element.");
    }

    svg.appendChild(line);
}

    //displays root
    drawNode(node, x, y);
    displayNodes(node.left, x - 100, y + 50, true);
    displayNodes(node.right, x + 100, y + 50, false);
}

displayNodes(root, 400, 50);