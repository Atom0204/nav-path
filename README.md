🧭 Navigation Pathfinder
Visualize BFS, DFS, and Dijkstra’s Algorithm with Flowing RGB Path Animation

This project is an interactive graph visualizer built using HTML, CSS, JavaScript, and optionally Flask for backend routing.
It allows users to:

Add/remove nodes

Add weighted edges

Run BFS, DFS, or Dijkstra

Visualize traversal order

Highlight shortest paths

Enjoy RGB WAVE animation on the final Dijkstra path

Watch smooth node vibration when exploring

The tool is ideal for DSA learning, algorithm demonstrations, and college projects.

🌈 Features
✔ Interactive Graph Builder

Click or manually enter coordinates to add nodes

Create weighted edges between any two nodes

Drag nodes if enabled (optional)

✔ Algorithms Supported

BFS

DFS

Dijkstra’s Algorithm (shortest path)

Each algorithm visually highlights:

Visiting order

Current node

Final discovered path

✔ RGB Wave Animation (Razer-like Effect)

The final Dijkstra shortest path glows with a smooth flowing rainbow gradient, exactly like an RGB gaming keyboard wave mode.

✔ Node Vibration Feedback

Explored nodes “vibrate” briefly during search to show activity.

✔ Clean UI Panels

Includes:

Add Node

Add Edge

Run Algorithm

Clear Graph

Delete Node

📂 Project Structure
project/
│
├── static/
│   ├── style.css        # All UI/animation styling
│   ├── script.js        # Graph logic + BFS/DFS/Dijkstra + RGB wave
│
├── templates/
│   └── index.html       # Main interface
│
└── app.py (optional)    # Flask server
└── README.md

🚀 How to Run (With Flask)
1️⃣ Install Flask
pip install flask

2️⃣ Run the App
python app.py

3️⃣ Open Browser
http://127.0.0.1:5000

📝 How to Use
➤ Add Nodes

Enter:

Node ID

X position

Y position
Click Add Node

➤ Add Edges

Enter:

From node

To node

Weight

Click Add Edge

➤ Run Algorithms

Enter:

Start node

End node

Click BFS / DFS / Dijkstra

➤ Clear Graph

Resets everything.

➤ Delete Node

Enter a node ID to remove it + all connected edges.

🌈 RGB Wave Explanation

The flowing color animation is applied only to the final shortest path.
The logic adds a CSS class:

el.classList.remove("rgb-wave");
void el.offsetWidth;
el.classList.add("rgb-wave");


This forces the gradient animation to start instantly.

⚙️ Technologies Used

HTML5 Canvas

CSS3 (Animations, gradients)

JavaScript (ES6)

Flask (optional)

📸 Demo (Optional)

If you want, I can generate preview images or GIFs of your working interface.

🛠 Future Improvements (Optional)

Drag-to-move nodes

Export/Import graph

A* search

Dark mode

Speed controller slider