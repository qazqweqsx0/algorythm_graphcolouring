function greedyColoring(graph) {
  const vertices = Object.keys(graph).sort(
    (a, b) => graph[b].length - graph[a].length
  );

  const colors = {};
  let maxColor = -1;

  for (const vertex of vertices) {
    const usedNeighborColors = new Set();
    for (const neighbor of graph[vertex]) {
      if (colors[neighbor] !== undefined) {
        usedNeighborColors.add(colors[neighbor]);
      }
    }

    let color = 0;
    while (usedNeighborColors.has(color)) {
      color++;
    }

    colors[vertex] = color;
    if (color > maxColor) {
      maxColor = color;
    }
  }

  return {
    colors,
    chromaticNumberApprox: maxColor + 1,
  };
}

const graph = {
  A: ['B', 'C', 'D'],
  B: ['A', 'C'],
  C: ['A', 'B', 'D'],
  D: ['A', 'C', 'E'],
  E: ['D']
};

console.log('Жадный алгоритм:', greedyColoring(graph));