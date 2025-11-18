let nodes = [];
let edges = [];
let animatedNodes = new Set();
let highlightedPath = [];
let hoverNode = null;

// Dragging
let draggingNode = null;
let offsetX = 0;
let offsetY = 0;

// Initialize sample data
function initializeSampleGraph() {
    nodes = [
        {id: 1, x: 100, y: 100},
        {id: 2, x: 200, y: 80},
        {id: 3, x: 320, y: 90},
        {id: 4, x: 450, y: 100},
        {id: 5, x: 550, y: 120},
        {id: 6, x: 100, y: 200},
        {id: 7, x: 250, y: 220},
        {id: 8, x: 400, y: 240},
        {id: 9, x: 550, y: 250},
        {id: 10, x: 100, y: 350},
        {id: 11, x: 280, y: 360},
        {id: 12, x: 420, y: 380},
        {id: 13, x: 550, y: 370},
        {id: 14, x: 200, y: 480},
        {id: 15, x: 450, y: 500}
    ];

    edges = [
        {from: 1, to: 2, weight: 4},
        {from: 2, to: 3, weight: 5},
        {from: 3, to: 4, weight: 6},
        {from: 4, to: 5, weight: 5},

        {from: 6, to: 7, weight: 5},
        {from: 7, to: 8, weight: 6},
        {from: 8, to: 9, weight: 5},

        {from: 10, to: 11, weight: 7},
        {from: 11, to: 12, weight: 6},
        {from: 12, to: 13, weight: 5},

        {from: 1, to: 6, weight: 3},
        {from: 2, to: 7, weight: 4},
        {from: 3, to: 8, weight: 4},
        {from: 4, to: 9, weight: 4},
        {from: 5, to: 9, weight: 3},

        {from: 6, to: 10, weight: 5},
        {from: 7, to: 11, weight: 5},
        {from: 8, to: 12, weight: 5},
        {from: 9, to: 13, weight: 4},

        {from: 2, to: 4, weight: 7},
        {from: 7, to: 9, weight: 8},
        {from: 11, to: 13, weight: 9},
        {from: 10, to: 14, weight: 6},
        {from: 11, to: 14, weight: 5},
        {from: 14, to: 15, weight: 7},
        {from: 12, to: 15, weight: 6},
        {from: 13, to: 15, weight: 8},
        {from: 1, to: 7, weight: 6},
        {from: 3, to: 7, weight: 7},
        {from: 5, to: 12, weight: 10}
    ];

    drawGraph();
    setTimeout(() => animateEdgeDrawing(), 300);
}

/* ======================= Dragging ======================= */

function startDrag(e) {
    const rect = graphCanvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    for (let node of nodes) {
        if (Math.hypot(x - node.x, y - node.y) <= 20) {
            draggingNode = node;
            offsetX = x - node.x;
            offsetY = y - node.y;
            break;
        }
    }
}

function dragNode(e) {
    if (!draggingNode) return;

    const rect = graphCanvas.getBoundingClientRect();
    draggingNode.x = e.clientX - rect.left - offsetX;
    draggingNode.y = e.clientY - rect.top - offsetY;

    drawGraph();
}

function stopDrag() {
    draggingNode = null;
}

/* ======================= Hover Highlight ======================= */

function highlightHoverNode(e) {
    const rect = graphCanvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    hoverNode = null;

    for (let node of nodes) {
        if (Math.hypot(x - node.x, y - node.y) <= 20) {
            hoverNode = node.id;
        }
    }

    drawGraph();
}

/* ======================= Edge Animation ======================= */

async function animateEdgeDrawing() {
    const canvas = document.getElementById("graphCanvas");
    const ctx = canvas.getContext("2d");

    for (let edge of edges) {
        const a = nodes.find(n => n.id === edge.from);
        const b = nodes.find(n => n.id === edge.to);
        if (!a || !b) continue;

        let progress = 0;
        while (progress <= 1) {
            drawGraph(); // redrawing keeps nodes visible

            ctx.strokeStyle = "#b4b4b4";
            ctx.lineWidth = 2;

            const x = a.x + (b.x - a.x) * progress;
            const y = a.y + (b.y - a.y) * progress;

            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(x, y);
            ctx.stroke();

            progress += 0.05;
            await new Promise(res => setTimeout(res, 16));
        }
    }
}

/* ======================= Pulse Animation ======================= */

function pulseNode(node) {
    let size = 20;
    let grow = true;

    const interval = setInterval(() => {
        if (!animatedNodes.has(node.id)) {
            clearInterval(interval);
            return;
        }

        size += grow ? 1 : -1;
        if (size >= 26) grow = false;
        if (size <= 20) grow = true;

        drawGraph(size, node.id);
    }, 40);
}

/* ======================= Node & Edge Rendering ======================= */

function drawGraph(pulseSize = 20, pulsingNode = null) {
    const canvas = document.getElementById('graphCanvas');
    const ctx = canvas.getContext('2d');

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw edges
    ctx.strokeStyle = '#999';
    ctx.lineWidth = 2;

    edges.forEach(e => {
        const a = nodes.find(n => n.id === e.from);
        const b = nodes.find(n => n.id === e.to);
        if (!a || !b) return;

        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();

        ctx.fillStyle = "#444";
        ctx.font = "12px Arial";
        ctx.fillText(e.weight, (a.x + b.x) / 2 + 4, (a.y + b.y) / 2 - 4);
    });

    // Highlight path
    if (highlightedPath.length > 1) {
        ctx.strokeStyle = "#FFD700";
        ctx.lineWidth = 4;
        ctx.globalAlpha = 0.7;

        for (let i = 0; i < highlightedPath.length - 1; i++) {
            const a = nodes.find(n => n.id === highlightedPath[i]);
            const b = nodes.find(n => n.id === highlightedPath[i + 1]);

            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
        }
        ctx.globalAlpha = 1;
    }

    // Draw nodes
    nodes.forEach(node => {
        let size = node.id === pulsingNode ? pulseSize : 20;
        let color = "#667eea";

        if (highlightedPath.includes(node.id)) color = "#FFD700";
        else if (animatedNodes.has(node.id)) color = "#4facfe";

        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(node.x, node.y, size, 0, Math.PI * 2);
        ctx.fill();

        // Node border
        if (hoverNode === node.id) {
            ctx.strokeStyle = "#00c2ff";
            ctx.lineWidth = 4;
            ctx.stroke();
        } else if (highlightedPath.includes(node.id)) {
            ctx.strokeStyle = "#FF8C00";
            ctx.lineWidth = 3;
            ctx.stroke();
        }

        ctx.fillStyle = "white";
        ctx.font = "bold 16px Arial";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(node.id, node.x, node.y);
    });
}

/* ======================= Adding Nodes/Edges ======================= */

function addNode() {
    const id = +nodeId.value;
    const x = +nodeX.value;
    const y = +nodeY.value;

    if (!id || !x || !y) return alert("Fill all fields");
    if (nodes.find(n => n.id === id)) return alert("Node ID exists");

    nodes.push({ id, x, y });
    nodeId.value = nodeX.value = nodeY.value = "";
    drawGraph();
}

function addEdge() {
    const from = +fromNode.value;
    const to = +toNode.value;
    const weight = +edgeWeight.value;

    if (!from || !to || !weight) return alert("Fill all fields");
    if (!nodes.find(n => n.id === from)) return alert("From-node missing");
    if (!nodes.find(n => n.id === to)) return alert("To-node missing");

    edges.push({ from, to, weight });
    fromNode.value = toNode.value = "";
    edgeWeight.value = 1;
    drawGraph();
}


/* ======================= Delete Node ======================= */

function deleteNodeById() {
    const id = +document.getElementById("deleteNodeId").value;

    if (!id) return alert("Enter a node ID");
    if (!nodes.find(n => n.id === id)) return alert("Node does not exist");

    // Remove the node
    nodes = nodes.filter(n => n.id !== id);

    // Remove all connected edges
    edges = edges.filter(e => e.from !== id && e.to !== id);

    // Remove animations involving this node
    animatedNodes.delete(id);

    // Remove from highlighted path
    highlightedPath = highlightedPath.filter(n => n !== id);

    drawGraph();
}




/* ======================= Clear Graph ======================= */

function clearGraph() {
    nodes = [];
    edges = [];
    animatedNodes.clear();
    highlightedPath = [];

    results.innerHTML = "<p>Graph cleared</p>";
    drawGraph();
}

/* ======================= Run Algorithms ======================= */

async function runAlgorithm(algorithm) {
    const startNode = +document.getElementById("startNode").value;
    const endNode = +document.getElementById("endNode").value;

    if (!startNode) return alert("Enter start node");
    if (algorithm === "dijkstra" && !endNode) return alert("Enter end node");

    animatedNodes.clear();
    highlightedPath = [];

    const response = await fetch("/api/pathfinder", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ algorithm, nodes, edges, startNode, endNode })
    });

    const data = await response.json();

    displayResults(algorithm, data, startNode, endNode);
    await animateTraversal(algorithm, data);
}

/* ======================= Traversal Animation ======================= */

async function animateTraversal(algorithm, data) {
    const delayMs = 800; // adjustable

    if (algorithm === "bfs" || algorithm === "dfs") {
        for (let id of data.traversal) {
            animatedNodes.add(id);
            drawGraph();
            pulseNode(nodes.find(n => n.id === id));
            await wait(delayMs);
        }
    } else if (algorithm === "dijkstra" && data.path) {
        highlightedPath = data.path;

        for (let id of data.path) {
            animatedNodes.add(id);
            drawGraph();
            pulseNode(nodes.find(n => n.id === id));
            await wait(delayMs);
        }
    }
}

function wait(ms) {
    return new Promise(res => setTimeout(res, ms));
}

/* ======================= Show Results ======================= */

function displayResults(algorithm, data, startNode, endNode) {
    let html = "";

    if (algorithm === "bfs" || algorithm === "dfs") {
        html = `<div>
            <div><b>${algorithm.toUpperCase()} Traversal:</b></div>
            <div>${data.traversal.join(" → ")}</div>
        </div>`;
    } else {
        if (data.path?.length) {
            html = `<div>
                <div><b>Shortest Path:</b> ${data.path.join(" → ")}</div>
                <div><b>Distance:</b> ${data.distance}</div>
            </div>`;
        } else {
            html = `<p>No path found from ${startNode} to ${endNode}</p>`;
        }
    }

    document.getElementById("results").innerHTML = html;
}

/* ======================= Register Canvas Events ======================= */

window.onload = () => {
    const canvas = document.getElementById("graphCanvas");

    canvas.addEventListener("mousedown", startDrag);
    canvas.addEventListener("mousemove", dragNode);
    canvas.addEventListener("mousemove", highlightHoverNode);
    canvas.addEventListener("mouseup", stopDrag);
    canvas.addEventListener("mouseleave", stopDrag);

    initializeSampleGraph();
};
