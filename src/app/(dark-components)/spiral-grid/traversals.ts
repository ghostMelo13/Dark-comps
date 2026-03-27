
export function outwardSpiralIndices(rowCount: number, colCount: number) {
  const traversal: number[] = [];

  /**
    0 -> right
    1 -> bottom
    2 -> left
    3 -> top
  */
  let currRow = Math.floor(rowCount / 2);
  let currCol = Math.floor(colCount / 2);

  let stepSize = 1;
  let dir = 0; // right

  // console.log(gridArr[currRow][currCol]);
  while (stepSize <= Math.max(rowCount, colCount)) {
    for (let i = 0; i < 2; i++) {
      for (let j = 0; j < stepSize; j++) {

        if (dir === 0) { currCol += 1; } // right
        if (dir === 1) { currRow += 1; } // bottom
        if (dir === 2) { currCol -= 1; } // left 
        if (dir === 3) { currRow -= 1; } // top

        // console.log(gridArr[currRow][currCol]);
        if (
          currRow >= 0 && currRow < rowCount &&
          currCol >= 0 && currCol < colCount
        ) {
          // console.log(gridArr[currRow][currCol]);
          traversal.push(currRow * colCount + currCol);
        }
      }
      dir = (dir + 1) % 4;
    }
    stepSize += 1;
  }

  return traversal;
}

export function getAntiSpiralTraversalIndices(rowCount: number, colCount: number) {
  const traversal: number[] = [];

  let topRow = 0;
  let bottomRow = rowCount - 1;
  let leftCol = 0;
  let rightCol = colCount - 1;

  // const gridArr = [
  //   [1, 2, 3, 4, 5],
  //   [6, 7, 8, 9, 10],
  //   [11, 12, 13, 14, 15],
  //   [16, 17, 18, 19, 20],
  //   [21, 22, 23, 24, 25],
  // ];

  while (rightCol >= leftCol && topRow <= bottomRow) {
    // top edge
    for (let col = rightCol; col >= leftCol; col--) {
      traversal.push(topRow * colCount + col);
    }
    topRow++;

    // left edge
    for (let row = topRow; row <= bottomRow; row++) {
      traversal.push(row * colCount + leftCol);
    }
    leftCol++;

    if (topRow <= bottomRow) {
      // bottom edge
      for (let col = leftCol; col <= rightCol; col++) {
        traversal.push(bottomRow * colCount + col);
      }
      bottomRow--;
    }

    if (leftCol <= rightCol) {
      // right edge
      for (let row = bottomRow; row >= topRow; row--) {
        traversal.push(row * colCount + rightCol);
      }
      rightCol--;
    }
  }

  return traversal;
}










