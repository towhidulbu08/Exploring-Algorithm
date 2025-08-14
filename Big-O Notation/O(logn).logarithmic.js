/**
 * Binary Search Algorithm - O(log n) Time Complexity
 * --------------------------------------------------
 * This function searches for a target value in a sorted array.
 * At each step, it divides the search interval in half:
 *   - If the target is less than the middle element, search the left half.
 *   - If the target is greater, search the right half.
 *   - If the target equals the middle element, return its index.
 * The process repeats, reducing the search space by half each time.
 * This "halving" behavior leads to logarithmic time complexity: O(log n).
 */

function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    if (arr[mid] === target) {
      return mid; // Found target
    } else if (arr[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return -1; // Target not found
}

// Example usage:
const sortedArray = [1, 3, 5, 7, 9, 11, 13, 15];
const target = 9;
console.log(binarySearch(sortedArray, target));
