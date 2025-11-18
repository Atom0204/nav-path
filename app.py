from flask import Flask, render_template, request, jsonify
from collections import deque, defaultdict
import heapq

app = Flask(__name__)

class Graph:
    """Graph representation using adjacency list"""
    def __init__(self, nodes, edges):
        self.nodes = {node['id']: node for node in nodes}
        self.graph = defaultdict(list)
        
        # Build adjacency list
        for edge in edges:
            self.graph[edge['from']].append({
                'to': edge['to'],
                'weight': edge['weight']
            })
            # For undirected graph, add reverse edge
            self.graph[edge['to']].append({
                'to': edge['from'],
                'weight': edge['weight']
            })
    
    def bfs(self, start):
        """Breadth-First Search traversal"""
        visited = set()
        queue = deque([start])
        visited.add(start)
        traversal_order = []
        
        while queue:
            node = queue.popleft()
            traversal_order.append(node)
            
            for neighbor in self.graph[node]:
                if neighbor['to'] not in visited:
                    visited.add(neighbor['to'])
                    queue.append(neighbor['to'])
        
        return traversal_order
    
    def dfs(self, start, visited=None, traversal_order=None):
        """Depth-First Search traversal"""
        if visited is None:
            visited = set()
            traversal_order = []
        
        visited.add(start)
        traversal_order.append(start)
        
        for neighbor in self.graph[start]:
            if neighbor['to'] not in visited:
                self.dfs(neighbor['to'], visited, traversal_order)
        
        return traversal_order
    
    def dijkstra(self, start, end):
        """Dijkstra's algorithm for shortest path"""
        distances = {node: float('inf') for node in self.nodes.keys()}
        distances[start] = 0
        previous_nodes = {node: -1 for node in self.nodes.keys()}
        visited = set()
        
        # Min heap: (distance, node)
        heap = [(0, start)]
        
        while heap:
            current_distance, current_node = heapq.heappop(heap)
            
            if current_node in visited:
                continue
            
            visited.add(current_node)
            
            # Early exit if we reached the end
            if current_node == end:
                break
            
            for neighbor in self.graph[current_node]:
                neighbor_node = neighbor['to']
                weight = neighbor['weight']
                new_distance = current_distance + weight
                
                if new_distance < distances[neighbor_node]:
                    distances[neighbor_node] = new_distance
                    previous_nodes[neighbor_node] = current_node
                    heapq.heappush(heap, (new_distance, neighbor_node))
        
        # Reconstruct path
        path = []
        current = end
        while current != -1:
            path.append(current)
            current = previous_nodes[current]
        path.reverse()
        
        # Check if path exists
        if distances[end] == float('inf'):
            return {'path': [], 'distance': None}
        
        return {'path': path, 'distance': distances[end]}

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/pathfinder', methods=['POST'])
def pathfinder():
    """API endpoint for graph algorithms"""
    data = request.json
    
    algorithm = data.get('algorithm')
    nodes = data.get('nodes', [])
    edges = data.get('edges', [])
    start_node = data.get('startNode')
    end_node = data.get('endNode')
    
    try:
        graph = Graph(nodes, edges)
        
        if algorithm == 'bfs':
            result = {'traversal': graph.bfs(start_node)}
        elif algorithm == 'dfs':
            result = {'traversal': graph.dfs(start_node)}
        elif algorithm == 'dijkstra':
            result = graph.dijkstra(start_node, end_node)
        else:
            return jsonify({'error': 'Unknown algorithm'}), 400
        
        return jsonify(result)
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True, port=5000)
