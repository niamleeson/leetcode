const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/NeetCodeSolution-DsaQeE2l.js","assets/index-Dcqcspu9.js","assets/index-B8lMt2vp.css","assets/EnglishPseudocode-CQbZiHaD.js","assets/CopyableBlock-zTjsaxae.js","assets/CopyableBlock-DsmVkeQ6.css","assets/EnglishPseudocode-DJJXOVZn.css","assets/useProblemSolution-CPpyuaRX.js","assets/lazy-CZl_wEYX.js","assets/CodeBlock-DsfHVqog.js","assets/CodeBlock-BdMPWBA3.css","assets/FollowUpSolution-BV0wy5wp.js","assets/SolutionComplexity-CS8hT4Ii.js","assets/ComplexityVariables-BLyw-RV2.js","assets/FollowUpSolution-BDUG-eyP.css"])))=>i.map(i=>d[i]);
import{f as y,r as p,c as v,j as e,L as f,_ as w}from"./index-Dcqcspu9.js";import{P as x}from"./EnglishPseudocode-CQbZiHaD.js";import{u as M,P as S}from"./ProgrammingLanguageToggle-mZ2K6rw3.js";import{u as g}from"./usePersistedOpenSet-DPGC1WlT.js";import{h as I}from"./lazy-CZl_wEYX.js";import{h as k}from"./index-IbZx-HIx.js";import{C as m}from"./CodeBlock-DsfHVqog.js";const N=`class MinHeap {
  constructor() {
    this.heap = [];
  }

  get size() {
    return this.heap.length;
  }

  push(value) {
    const heap = this.heap;
    heap.push(value);

    let i = heap.length - 1;

    // Move up until the parent has a smaller or equal distance.
    while (i > 0) {
      const parent = Math.floor((i - 1) / 2);

      if (heap[parent][0] <= heap[i][0]) break;

      [heap[parent], heap[i]] = [heap[i], heap[parent]];
      i = parent;
    }
  }

  pop() {
    const heap = this.heap;
    if (heap.length === 0) return undefined;

    const min = heap[0];
    const last = heap.pop();

    if (heap.length > 0) {
      heap[0] = last;
      let i = 0;

      // Move down, swapping with the smaller child.
      while (true) {
        const left = 2 * i + 1;
        const right = 2 * i + 2;
        let smallest = i;

        if (left < heap.length && heap[left][0] < heap[smallest][0]) {
          smallest = left;
        }

        if (right < heap.length && heap[right][0] < heap[smallest][0]) {
          smallest = right;
        }

        if (smallest === i) break;

        [heap[i], heap[smallest]] = [heap[smallest], heap[i]];
        i = smallest;
      }
    }

    return min;
  }
}`,j={name:"Arrays & Hashing",templates:[{id:"hashmap-counter",name:"HashMap Frequency / Lookup",mnemonic:"See it, store it, ask if you've seen it.",python:`def solve(arr):
    count = {}
    for x in arr:
        # check condition using prior seen counts
        count[x] = count.get(x, 0) + 1
    return count`,javascript:`function solve(arr) {
  const count = new Map();
  for (const x of arr) {
    count.set(x, (count.get(x) || 0) + 1);
  }
  return count;
}`,problemIds:[1929,217,242,1,14,49,27,169,705,706,912,75,347,271,304,238,36,128,122,229,560,41]}],problems:[{id:1929,title:"Concatenation of Array",difficulty:"Easy",url:"https://leetcode.com/problems/concatenation-of-array/"},{id:217,title:"Contains Duplicate",difficulty:"Easy",url:"https://leetcode.com/problems/contains-duplicate/"},{id:242,title:"Valid Anagram",difficulty:"Easy",url:"https://leetcode.com/problems/valid-anagram/"},{id:1,title:"Two Sum",difficulty:"Easy",url:"https://leetcode.com/problems/two-sum/"},{id:14,title:"Longest Common Prefix",difficulty:"Easy",url:"https://leetcode.com/problems/longest-common-prefix/"},{id:49,title:"Group Anagrams",difficulty:"Medium",url:"https://leetcode.com/problems/group-anagrams/"},{id:27,title:"Remove Element",difficulty:"Easy",url:"https://leetcode.com/problems/remove-element/"},{id:169,title:"Majority Element",difficulty:"Easy",url:"https://leetcode.com/problems/majority-element/"},{id:705,title:"Design HashSet",difficulty:"Easy",url:"https://leetcode.com/problems/design-hashset/"},{id:706,title:"Design HashMap",difficulty:"Easy",url:"https://leetcode.com/problems/design-hashmap/"},{id:912,title:"Sort an Array",difficulty:"Medium",url:"https://leetcode.com/problems/sort-an-array/"},{id:75,title:"Sort Colors",difficulty:"Medium",url:"https://leetcode.com/problems/sort-colors/"},{id:347,title:"Top K Frequent Elements",difficulty:"Medium",url:"https://leetcode.com/problems/top-k-frequent-elements/"},{id:271,title:"Encode and Decode Strings",difficulty:"Medium",url:"https://leetcode.com/problems/encode-and-decode-strings/"},{id:304,title:"Range Sum Query 2D Immutable",difficulty:"Medium",url:"https://leetcode.com/problems/range-sum-query-2d-immutable/"},{id:238,title:"Product of Array Except Self",difficulty:"Medium",url:"https://leetcode.com/problems/product-of-array-except-self/"},{id:36,title:"Valid Sudoku",difficulty:"Medium",url:"https://leetcode.com/problems/valid-sudoku/"},{id:128,title:"Longest Consecutive Sequence",difficulty:"Medium",url:"https://leetcode.com/problems/longest-consecutive-sequence/"},{id:122,title:"Best Time to Buy And Sell Stock II",difficulty:"Medium",url:"https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii/"},{id:229,title:"Majority Element II",difficulty:"Medium",url:"https://leetcode.com/problems/majority-element-ii/"},{id:560,title:"Subarray Sum Equals K",difficulty:"Medium",url:"https://leetcode.com/problems/subarray-sum-equals-k/"},{id:41,title:"First Missing Positive",difficulty:"Hard",url:"https://leetcode.com/problems/first-missing-positive/"}]},C={name:"Two Pointers",templates:[{id:"converging-pointers",name:"Converging Two Pointers",mnemonic:"Two ends walk inward based on the sum/condition.",python:`def solve(arr):
    arr.sort()
    left, right = 0, len(arr) - 1
    while left < right:
        total = arr[left] + arr[right]
        if total == target:
            return [left, right]
        elif total < target:
            left += 1
        else:
            right -= 1
    return []`,javascript:`function solve(arr, target) {
  arr.sort((a, b) => a - b);
  let left = 0, right = arr.length - 1;
  while (left < right) {
    const total = arr[left] + arr[right];
    if (total === target) return [left, right];
    else if (total < target) left++;
    else right--;
  }
  return [];
}`,problemIds:[344,125,680,1768,88,26,167,15,18,189,11,881,42]}],problems:[{id:344,title:"Reverse String",difficulty:"Easy",url:"https://leetcode.com/problems/reverse-string/"},{id:125,title:"Valid Palindrome",difficulty:"Easy",url:"https://leetcode.com/problems/valid-palindrome/"},{id:680,title:"Valid Palindrome II",difficulty:"Easy",url:"https://leetcode.com/problems/valid-palindrome-ii/"},{id:1768,title:"Merge Strings Alternately",difficulty:"Easy",url:"https://leetcode.com/problems/merge-strings-alternately/"},{id:88,title:"Merge Sorted Array",difficulty:"Easy",url:"https://leetcode.com/problems/merge-sorted-array/"},{id:26,title:"Remove Duplicates From Sorted Array",difficulty:"Easy",url:"https://leetcode.com/problems/remove-duplicates-from-sorted-array/"},{id:167,title:"Two Sum II Input Array Is Sorted",difficulty:"Medium",url:"https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/"},{id:15,title:"3Sum",difficulty:"Medium",url:"https://leetcode.com/problems/3sum/"},{id:18,title:"4Sum",difficulty:"Medium",url:"https://leetcode.com/problems/4sum/"},{id:189,title:"Rotate Array",difficulty:"Medium",url:"https://leetcode.com/problems/rotate-array/"},{id:11,title:"Container With Most Water",difficulty:"Medium",url:"https://leetcode.com/problems/container-with-most-water/"},{id:881,title:"Boats to Save People",difficulty:"Medium",url:"https://leetcode.com/problems/boats-to-save-people/"},{id:42,title:"Trapping Rain Water",difficulty:"Hard",url:"https://leetcode.com/problems/trapping-rain-water/"}]},T={name:"Sliding Window",templates:[{id:"variable-window",name:"Variable-Size Sliding Window",mnemonic:"Expand right → shrink left while invalid → record.",python:`def sliding_window(arr):
    state = {}
    left = 0
    best = 0
    for right, x in enumerate(arr):
        state[x] = state.get(x, 0) + 1
        while invalid(state):
            state[arr[left]] -= 1
            if state[arr[left]] == 0:
                del state[arr[left]]
            left += 1
        best = max(best, right - left + 1)
    return best`,javascript:`function slidingWindow(arr) {
  const state = new Map();
  let left = 0, best = 0;
  for (let right = 0; right < arr.length; right++) {
    state.set(arr[right], (state.get(arr[right]) || 0) + 1);
    while (invalid(state)) {
      state.set(arr[left], state.get(arr[left]) - 1);
      if (state.get(arr[left]) === 0) state.delete(arr[left]);
      left++;
    }
    best = Math.max(best, right - left + 1);
  }
  return best;
}`,problemIds:[219,121,3,424,567,209,658,76,239]}],problems:[{id:219,title:"Contains Duplicate II",difficulty:"Easy",url:"https://leetcode.com/problems/contains-duplicate-ii/"},{id:121,title:"Best Time to Buy And Sell Stock",difficulty:"Easy",url:"https://leetcode.com/problems/best-time-to-buy-and-sell-stock/"},{id:3,title:"Longest Substring Without Repeating Characters",difficulty:"Medium",url:"https://leetcode.com/problems/longest-substring-without-repeating-characters/",solution:{explanation:"Invalid = any char count > 1. Expand right, shrink left while the incoming char repeats.",python:`def lengthOfLongestSubstring(s: str) -> int:
    seen = {}
    left = 0
    best = 0
    for right, ch in enumerate(s):
        seen[ch] = seen.get(ch, 0) + 1
        while seen[ch] > 1:
            seen[s[left]] -= 1
            left += 1
        best = max(best, right - left + 1)
    return best`,javascript:`function lengthOfLongestSubstring(s) {
  const seen = new Map();
  let left = 0, best = 0;
  for (let right = 0; right < s.length; right++) {
    const ch = s[right];
    seen.set(ch, (seen.get(ch) || 0) + 1);
    while (seen.get(ch) > 1) {
      seen.set(s[left], seen.get(s[left]) - 1);
      left++;
    }
    best = Math.max(best, right - left + 1);
  }
  return best;
}`}},{id:424,title:"Longest Repeating Character Replacement",difficulty:"Medium",url:"https://leetcode.com/problems/longest-repeating-character-replacement/"},{id:567,title:"Permutation In String",difficulty:"Medium",url:"https://leetcode.com/problems/permutation-in-string/"},{id:209,title:"Minimum Size Subarray Sum",difficulty:"Medium",url:"https://leetcode.com/problems/minimum-size-subarray-sum/"},{id:658,title:"Find K Closest Elements",difficulty:"Medium",url:"https://leetcode.com/problems/find-k-closest-elements/"},{id:76,title:"Minimum Window Substring",difficulty:"Hard",url:"https://leetcode.com/problems/minimum-window-substring/"},{id:239,title:"Sliding Window Maximum",difficulty:"Hard",url:"https://leetcode.com/problems/sliding-window-maximum/"}]},F={name:"Stack",templates:[{id:"monotonic-stack",name:"Monotonic Stack",mnemonic:"Push small, pop when the newcomer breaks the trend.",python:`def solve(arr):
    stack = []
    answer = [-1] * len(arr)
    for i, x in enumerate(arr):
        while stack and arr[stack[-1]] < x:
            answer[stack.pop()] = x
        stack.append(i)
    return answer`,javascript:`function solve(arr) {
  const stack = [];
  const answer = Array(arr.length).fill(-1);
  for (let i = 0; i < arr.length; i++) {
    while (stack.length && arr[stack[stack.length - 1]] < arr[i]) {
      answer[stack.pop()] = arr[i];
    }
    stack.push(i);
  }
  return answer;
}`,problemIds:[682,20,225,232,155,150,735,739,901,853,71,394,895,84]}],problems:[{id:682,title:"Baseball Game",difficulty:"Easy",url:"https://leetcode.com/problems/baseball-game/"},{id:20,title:"Valid Parentheses",difficulty:"Easy",url:"https://leetcode.com/problems/valid-parentheses/"},{id:225,title:"Implement Stack Using Queues",difficulty:"Easy",url:"https://leetcode.com/problems/implement-stack-using-queues/"},{id:232,title:"Implement Queue using Stacks",difficulty:"Easy",url:"https://leetcode.com/problems/implement-queue-using-stacks/"},{id:155,title:"Min Stack",difficulty:"Medium",url:"https://leetcode.com/problems/min-stack/"},{id:150,title:"Evaluate Reverse Polish Notation",difficulty:"Medium",url:"https://leetcode.com/problems/evaluate-reverse-polish-notation/"},{id:735,title:"Asteroid Collision",difficulty:"Medium",url:"https://leetcode.com/problems/asteroid-collision/"},{id:739,title:"Daily Temperatures",difficulty:"Medium",url:"https://leetcode.com/problems/daily-temperatures/"},{id:901,title:"Online Stock Span",difficulty:"Medium",url:"https://leetcode.com/problems/online-stock-span/"},{id:853,title:"Car Fleet",difficulty:"Medium",url:"https://leetcode.com/problems/car-fleet/"},{id:71,title:"Simplify Path",difficulty:"Medium",url:"https://leetcode.com/problems/simplify-path/"},{id:394,title:"Decode String",difficulty:"Medium",url:"https://leetcode.com/problems/decode-string/"},{id:895,title:"Maximum Frequency Stack",difficulty:"Hard",url:"https://leetcode.com/problems/maximum-frequency-stack/"},{id:84,title:"Largest Rectangle In Histogram",difficulty:"Hard",url:"https://leetcode.com/problems/largest-rectangle-in-histogram/"}]},R={name:"Binary Search",templates:[{id:"binary-search-answer",name:"Binary Search (on index or answer)",mnemonic:"Halve the space until the condition flips.",python:`def solve(arr, target):
    lo, hi = 0, len(arr) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if arr[mid] == target:
            return mid
        if arr[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1`,javascript:`function solve(arr, target) {
  let lo = 0, hi = arr.length - 1;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}`,problemIds:[704,35,374,69,74,875,1011,153,33,81,981,410,4,1095]}],problems:[{id:704,title:"Binary Search",difficulty:"Easy",url:"https://leetcode.com/problems/binary-search/"},{id:35,title:"Search Insert Position",difficulty:"Easy",url:"https://leetcode.com/problems/search-insert-position/"},{id:374,title:"Guess Number Higher Or Lower",difficulty:"Easy",url:"https://leetcode.com/problems/guess-number-higher-or-lower/"},{id:69,title:"Sqrt(x)",difficulty:"Easy",url:"https://leetcode.com/problems/sqrtx/"},{id:74,title:"Search a 2D Matrix",difficulty:"Medium",url:"https://leetcode.com/problems/search-a-2d-matrix/"},{id:875,title:"Koko Eating Bananas",difficulty:"Medium",url:"https://leetcode.com/problems/koko-eating-bananas/"},{id:1011,title:"Capacity to Ship Packages Within D Days",difficulty:"Medium",url:"https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/"},{id:153,title:"Find Minimum In Rotated Sorted Array",difficulty:"Medium",url:"https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/"},{id:33,title:"Search In Rotated Sorted Array",difficulty:"Medium",url:"https://leetcode.com/problems/search-in-rotated-sorted-array/"},{id:81,title:"Search In Rotated Sorted Array II",difficulty:"Medium",url:"https://leetcode.com/problems/search-in-rotated-sorted-array-ii/"},{id:981,title:"Time Based Key Value Store",difficulty:"Medium",url:"https://leetcode.com/problems/time-based-key-value-store/"},{id:410,title:"Split Array Largest Sum",difficulty:"Hard",url:"https://leetcode.com/problems/split-array-largest-sum/"},{id:4,title:"Median of Two Sorted Arrays",difficulty:"Hard",url:"https://leetcode.com/problems/median-of-two-sorted-arrays/"},{id:1095,title:"Find in Mountain Array",difficulty:"Hard",url:"https://leetcode.com/problems/find-in-mountain-array/"}]},E={name:"Linked List",templates:[{id:"dummy-two-pointer",name:"Dummy Head + Prev/Curr Pointers",mnemonic:"Dummy head, walk with prev and curr, rewire.",python:`def reverse_list(head):
    prev, curr = None, head
    while curr:
        nxt = curr.next
        curr.next = prev
        prev, curr = curr, nxt
    return prev`,javascript:`function reverseList(head) {
  let prev = null, curr = head;
  while (curr) {
    const nxt = curr.next;
    curr.next = prev;
    prev = curr;
    curr = nxt;
  }
  return prev;
}`,problemIds:[206,21,141,143,19,138,2,287,92,622,146,460,23,25]}],problems:[{id:206,title:"Reverse Linked List",difficulty:"Easy",url:"https://leetcode.com/problems/reverse-linked-list/"},{id:21,title:"Merge Two Sorted Lists",difficulty:"Easy",url:"https://leetcode.com/problems/merge-two-sorted-lists/"},{id:141,title:"Linked List Cycle",difficulty:"Easy",url:"https://leetcode.com/problems/linked-list-cycle/"},{id:143,title:"Reorder List",difficulty:"Medium",url:"https://leetcode.com/problems/reorder-list/"},{id:19,title:"Remove Nth Node From End of List",difficulty:"Medium",url:"https://leetcode.com/problems/remove-nth-node-from-end-of-list/"},{id:138,title:"Copy List With Random Pointer",difficulty:"Medium",url:"https://leetcode.com/problems/copy-list-with-random-pointer/"},{id:2,title:"Add Two Numbers",difficulty:"Medium",url:"https://leetcode.com/problems/add-two-numbers/"},{id:287,title:"Find The Duplicate Number",difficulty:"Medium",url:"https://leetcode.com/problems/find-the-duplicate-number/"},{id:92,title:"Reverse Linked List II",difficulty:"Medium",url:"https://leetcode.com/problems/reverse-linked-list-ii/"},{id:622,title:"Design Circular Queue",difficulty:"Medium",url:"https://leetcode.com/problems/design-circular-queue/"},{id:146,title:"LRU Cache",difficulty:"Medium",url:"https://leetcode.com/problems/lru-cache/"},{id:460,title:"LFU Cache",difficulty:"Hard",url:"https://leetcode.com/problems/lfu-cache/"},{id:23,title:"Merge K Sorted Lists",difficulty:"Hard",url:"https://leetcode.com/problems/merge-k-sorted-lists/"},{id:25,title:"Reverse Nodes In K Group",difficulty:"Hard",url:"https://leetcode.com/problems/reverse-nodes-in-k-group/"}]},O={name:"Trees",templates:[{id:"dfs-recurse",name:"DFS Recursion (solve left, solve right, combine)",mnemonic:"Solve left, solve right, combine at the root.",python:`def max_depth(root):
    if not root:
        return 0
    return 1 + max(max_depth(root.left), max_depth(root.right))`,javascript:`function maxDepth(root) {
  if (!root) return 0;
  return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}`,problemIds:[94,144,145,226,104,543,110,100,572,235,701,450,102,199,427,1448,98,230,105,337,1325,124,297]}],problems:[{id:94,title:"Binary Tree Inorder Traversal",difficulty:"Easy",url:"https://leetcode.com/problems/binary-tree-inorder-traversal/"},{id:144,title:"Binary Tree Preorder Traversal",difficulty:"Easy",url:"https://leetcode.com/problems/binary-tree-preorder-traversal/"},{id:145,title:"Binary Tree Postorder Traversal",difficulty:"Easy",url:"https://leetcode.com/problems/binary-tree-postorder-traversal/"},{id:226,title:"Invert Binary Tree",difficulty:"Easy",url:"https://leetcode.com/problems/invert-binary-tree/"},{id:104,title:"Maximum Depth of Binary Tree",difficulty:"Easy",url:"https://leetcode.com/problems/maximum-depth-of-binary-tree/"},{id:543,title:"Diameter of Binary Tree",difficulty:"Easy",url:"https://leetcode.com/problems/diameter-of-binary-tree/"},{id:110,title:"Balanced Binary Tree",difficulty:"Easy",url:"https://leetcode.com/problems/balanced-binary-tree/"},{id:100,title:"Same Tree",difficulty:"Easy",url:"https://leetcode.com/problems/same-tree/"},{id:572,title:"Subtree of Another Tree",difficulty:"Easy",url:"https://leetcode.com/problems/subtree-of-another-tree/"},{id:235,title:"Lowest Common Ancestor of a Binary Search Tree",difficulty:"Medium",url:"https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/"},{id:701,title:"Insert into a Binary Search Tree",difficulty:"Medium",url:"https://leetcode.com/problems/insert-into-a-binary-search-tree/"},{id:450,title:"Delete Node in a BST",difficulty:"Medium",url:"https://leetcode.com/problems/delete-node-in-a-bst/"},{id:102,title:"Binary Tree Level Order Traversal",difficulty:"Medium",url:"https://leetcode.com/problems/binary-tree-level-order-traversal/"},{id:199,title:"Binary Tree Right Side View",difficulty:"Medium",url:"https://leetcode.com/problems/binary-tree-right-side-view/"},{id:427,title:"Construct Quad Tree",difficulty:"Medium",url:"https://leetcode.com/problems/construct-quad-tree/"},{id:1448,title:"Count Good Nodes In Binary Tree",difficulty:"Medium",url:"https://leetcode.com/problems/count-good-nodes-in-binary-tree/"},{id:98,title:"Validate Binary Search Tree",difficulty:"Medium",url:"https://leetcode.com/problems/validate-binary-search-tree/"},{id:230,title:"Kth Smallest Element In a Bst",difficulty:"Medium",url:"https://leetcode.com/problems/kth-smallest-element-in-a-bst/"},{id:105,title:"Construct Binary Tree From Preorder And Inorder Traversal",difficulty:"Medium",url:"https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/"},{id:337,title:"House Robber III",difficulty:"Medium",url:"https://leetcode.com/problems/house-robber-iii/"},{id:1325,title:"Delete Leaves With a Given Value",difficulty:"Medium",url:"https://leetcode.com/problems/delete-leaves-with-a-given-value/"},{id:124,title:"Binary Tree Maximum Path Sum",difficulty:"Hard",url:"https://leetcode.com/problems/binary-tree-maximum-path-sum/"},{id:297,title:"Serialize And Deserialize Binary Tree",difficulty:"Hard",url:"https://leetcode.com/problems/serialize-and-deserialize-binary-tree/"}]},P={name:"Heap / Priority Queue",reference:{title:"JavaScript Min-Heap",description:`Store numbers in an array. Each parent is smaller than or equal to its children, so the minimum stays at index 0.
Push: add at the end, then move upward.
Pop: remove the minimum, put the last value at the top, then move it downward.`,javascript:`class MinHeap {
    constructor() {
        this.values = [];
    }

    size() {
        return this.values.length;
    }

    peek() {
        return this.values[0];
    }

    swap(a, b) {
        const temp = this.values[a];
        this.values[a] = this.values[b];
        this.values[b] = temp;
    }

    push(value) {
        this.values.push(value);

        let index = this.values.length - 1;

        // Move the new value up.
        while (index > 0) {
            const parent = Math.floor((index - 1) / 2);

            if (this.values[parent] <= this.values[index]) break;

            this.swap(parent, index);
            index = parent;
        }
    }

    pop() {
        if (this.values.length === 0) return undefined;

        const smallest = this.values[0];
        const last = this.values.pop();

        if (this.values.length === 0) return smallest;

        this.values[0] = last;

        let index = 0;

        // Move the replacement down.
        while (true) {
            const left = 2 * index + 1;
            const right = 2 * index + 2;

            let smallestIndex = index;

            if (
                left < this.values.length &&
                this.values[left] < this.values[smallestIndex]
            ) {
                smallestIndex = left;
            }

            if (
                right < this.values.length &&
                this.values[right] < this.values[smallestIndex]
            ) {
                smallestIndex = right;
            }

            if (smallestIndex === index) break;

            this.swap(index, smallestIndex);
            index = smallestIndex;
        }

        return smallest;
    }
}`,usage:`const heap = new MinHeap();

heap.push(5);
heap.push(1);
heap.push(3);

heap.peek(); // 1 — stays in the heap

heap.pop();  // 1
heap.pop();  // 3
heap.pop();  // 5
heap.pop();  // undefined — empty
heap.size(); // 0`,complexity:"push / pop: O(log n) · peek / size: O(1) · space: O(n)"},templates:[{id:"top-k-heap",name:"Top-K with Min-Heap",mnemonic:"Keep the best K on the heap, evict the worst.",python:`import heapq
def top_k(arr, k):
    heap = []
    for x in arr:
        heapq.heappush(heap, x)
        if len(heap) > k:
            heapq.heappop(heap)
    return heap`,javascript:`// Use a MinHeap class or simulate with sorted insertion.
function topK(arr, k) {
  const heap = []; // behaves like min-heap via manual sift
  for (const x of arr) {
    heap.push(x);
    heap.sort((a, b) => a - b);
    if (heap.length > k) heap.shift();
  }
  return heap;
}`,problemIds:[703,1046,973,215,621,355,1834,767,1405,1094,295,502]}],problems:[{id:703,title:"Kth Largest Element In a Stream",difficulty:"Easy",url:"https://leetcode.com/problems/kth-largest-element-in-a-stream/"},{id:1046,title:"Last Stone Weight",difficulty:"Easy",url:"https://leetcode.com/problems/last-stone-weight/"},{id:973,title:"K Closest Points to Origin",difficulty:"Medium",url:"https://leetcode.com/problems/k-closest-points-to-origin/"},{id:215,title:"Kth Largest Element In An Array",difficulty:"Medium",url:"https://leetcode.com/problems/kth-largest-element-in-an-array/"},{id:621,title:"Task Scheduler",difficulty:"Medium",url:"https://leetcode.com/problems/task-scheduler/"},{id:355,title:"Design Twitter",difficulty:"Medium",url:"https://leetcode.com/problems/design-twitter/"},{id:1834,title:"Single Threaded CPU",difficulty:"Medium",url:"https://leetcode.com/problems/single-threaded-cpu/"},{id:767,title:"Reorganize String",difficulty:"Medium",url:"https://leetcode.com/problems/reorganize-string/"},{id:1405,title:"Longest Happy String",difficulty:"Medium",url:"https://leetcode.com/problems/longest-happy-string/"},{id:1094,title:"Car Pooling",difficulty:"Medium",url:"https://leetcode.com/problems/car-pooling/"},{id:295,title:"Find Median From Data Stream",difficulty:"Hard",url:"https://leetcode.com/problems/find-median-from-data-stream/"},{id:502,title:"IPO",difficulty:"Hard",url:"https://leetcode.com/problems/ipo/"}]},q={name:"Backtracking",templates:[{id:"choose-recurse-unchoose",name:"Choose / Recurse / Unchoose",mnemonic:"Pick it, go deeper, undo before the next pick.",python:`def subsets(nums):
    result = []
    path = []
    def backtrack(start):
        result.append(path[:])
        for i in range(start, len(nums)):
            path.append(nums[i])
            backtrack(i + 1)
            path.pop()
    backtrack(0)
    return result`,javascript:`function subsets(nums) {
  const result = [];
  const path = [];
  function backtrack(start) {
    result.push([...path]);
    for (let i = start; i < nums.length; i++) {
      path.push(nums[i]);
      backtrack(i + 1);
      path.pop();
    }
  }
  backtrack(0);
  return result;
}`,problemIds:[1863,78,39,40,77,46,90,47,22,79,131,17,473,698,51,52,140]}],problems:[{id:1863,title:"Sum of All Subsets XOR Total",difficulty:"Easy",url:"https://leetcode.com/problems/sum-of-all-subset-xor-totals/"},{id:78,title:"Subsets",difficulty:"Medium",url:"https://leetcode.com/problems/subsets/"},{id:39,title:"Combination Sum",difficulty:"Medium",url:"https://leetcode.com/problems/combination-sum/"},{id:40,title:"Combination Sum II",difficulty:"Medium",url:"https://leetcode.com/problems/combination-sum-ii/"},{id:77,title:"Combinations",difficulty:"Medium",url:"https://leetcode.com/problems/combinations/"},{id:46,title:"Permutations",difficulty:"Medium",url:"https://leetcode.com/problems/permutations/"},{id:90,title:"Subsets II",difficulty:"Medium",url:"https://leetcode.com/problems/subsets-ii/"},{id:47,title:"Permutations II",difficulty:"Medium",url:"https://leetcode.com/problems/permutations-ii/"},{id:22,title:"Generate Parentheses",difficulty:"Medium",url:"https://leetcode.com/problems/generate-parentheses/"},{id:79,title:"Word Search",difficulty:"Medium",url:"https://leetcode.com/problems/word-search/"},{id:131,title:"Palindrome Partitioning",difficulty:"Medium",url:"https://leetcode.com/problems/palindrome-partitioning/"},{id:17,title:"Letter Combinations of a Phone Number",difficulty:"Medium",url:"https://leetcode.com/problems/letter-combinations-of-a-phone-number/"},{id:473,title:"Matchsticks to Square",difficulty:"Medium",url:"https://leetcode.com/problems/matchsticks-to-square/"},{id:698,title:"Partition to K Equal Sum Subsets",difficulty:"Medium",url:"https://leetcode.com/problems/partition-to-k-equal-sum-subsets/"},{id:51,title:"N Queens",difficulty:"Hard",url:"https://leetcode.com/problems/n-queens/"},{id:52,title:"N Queens II",difficulty:"Hard",url:"https://leetcode.com/problems/n-queens-ii/"},{id:140,title:"Word Break II",difficulty:"Hard",url:"https://leetcode.com/problems/word-break-ii/"}]},A={name:"Tries",templates:[{id:"trie-insert-search",name:"Trie Insert / Search",mnemonic:"Walk character by character, branch on need.",python:`class Trie:
    def __init__(self):
        self.root = {}
    def insert(self, word):
        node = self.root
        for c in word:
            node = node.setdefault(c, {})
        node['$'] = True
    def search(self, word):
        node = self.root
        for c in word:
            if c not in node:
                return False
            node = node[c]
        return '$' in node`,javascript:`class Trie {
  constructor() { this.root = {}; }
  insert(word) {
    let node = this.root;
    for (const c of word) {
      if (!node[c]) node[c] = {};
      node = node[c];
    }
    node.$ = true;
  }
  search(word) {
    let node = this.root;
    for (const c of word) {
      if (!node[c]) return false;
      node = node[c];
    }
    return !!node.$;
  }
}`,problemIds:[208,211,2707,212]}],problems:[{id:208,title:"Implement Trie Prefix Tree",difficulty:"Medium",url:"https://leetcode.com/problems/implement-trie-prefix-tree/"},{id:211,title:"Design Add And Search Words Data Structure",difficulty:"Medium",url:"https://leetcode.com/problems/design-add-and-search-words-data-structure/"},{id:2707,title:"Extra Characters in a String",difficulty:"Medium",url:"https://leetcode.com/problems/extra-characters-in-a-string/"},{id:212,title:"Word Search II",difficulty:"Hard",url:"https://leetcode.com/problems/word-search-ii/"}]},_={name:"Graphs",templates:[{id:"bfs-grid",name:"BFS on Grid / Graph",mnemonic:"Queue, mark visited, expand neighbors.",python:`from collections import deque
def bfs(grid, start):
    q = deque([start])
    seen = {start}
    while q:
        r, c = q.popleft()
        for dr, dc in [(1,0),(-1,0),(0,1),(0,-1)]:
            nr, nc = r+dr, c+dc
            if 0 <= nr < len(grid) and 0 <= nc < len(grid[0]) and (nr,nc) not in seen:
                seen.add((nr,nc))
                q.append((nr,nc))
    return seen`,javascript:`function bfs(grid, start) {
  const q = [start];
  const seen = new Set([start.join(',')]);
  const dirs = [[1,0],[-1,0],[0,1],[0,-1]];
  while (q.length) {
    const [r, c] = q.shift();
    for (const [dr, dc] of dirs) {
      const nr = r+dr, nc = c+dc;
      const key = nr+','+nc;
      if (nr>=0 && nr<grid.length && nc>=0 && nc<grid[0].length && !seen.has(key)) {
        seen.add(key);
        q.push([nr, nc]);
      }
    }
  }
  return seen;
}`,problemIds:[463,953,997,200,695,133,286,994,417,130,752,207,210,261,1462,323,684,721,399,310,127]}],problems:[{id:463,title:"Island Perimeter",difficulty:"Easy",url:"https://leetcode.com/problems/island-perimeter/"},{id:953,title:"Verifying An Alien Dictionary",difficulty:"Easy",url:"https://leetcode.com/problems/verifying-an-alien-dictionary/"},{id:997,title:"Find the Town Judge",difficulty:"Easy",url:"https://leetcode.com/problems/find-the-town-judge/"},{id:200,title:"Number of Islands",difficulty:"Medium",url:"https://leetcode.com/problems/number-of-islands/"},{id:695,title:"Max Area of Island",difficulty:"Medium",url:"https://leetcode.com/problems/max-area-of-island/"},{id:133,title:"Clone Graph",difficulty:"Medium",url:"https://leetcode.com/problems/clone-graph/"},{id:286,title:"Walls And Gates",difficulty:"Medium",url:"https://leetcode.com/problems/walls-and-gates/"},{id:994,title:"Rotting Oranges",difficulty:"Medium",url:"https://leetcode.com/problems/rotting-oranges/"},{id:417,title:"Pacific Atlantic Water Flow",difficulty:"Medium",url:"https://leetcode.com/problems/pacific-atlantic-water-flow/"},{id:130,title:"Surrounded Regions",difficulty:"Medium",url:"https://leetcode.com/problems/surrounded-regions/"},{id:752,title:"Open The Lock",difficulty:"Medium",url:"https://leetcode.com/problems/open-the-lock/"},{id:207,title:"Course Schedule",difficulty:"Medium",url:"https://leetcode.com/problems/course-schedule/"},{id:210,title:"Course Schedule II",difficulty:"Medium",url:"https://leetcode.com/problems/course-schedule-ii/"},{id:261,title:"Graph Valid Tree",difficulty:"Medium",url:"https://leetcode.com/problems/graph-valid-tree/"},{id:1462,title:"Course Schedule IV",difficulty:"Medium",url:"https://leetcode.com/problems/course-schedule-iv/"},{id:323,title:"Number of Connected Components In An Undirected Graph",difficulty:"Medium",url:"https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/"},{id:684,title:"Redundant Connection",difficulty:"Medium",url:"https://leetcode.com/problems/redundant-connection/"},{id:721,title:"Accounts Merge",difficulty:"Medium",url:"https://leetcode.com/problems/accounts-merge/"},{id:399,title:"Evaluate Division",difficulty:"Medium",url:"https://leetcode.com/problems/evaluate-division/"},{id:310,title:"Minimum Height Trees",difficulty:"Medium",url:"https://leetcode.com/problems/minimum-height-trees/"},{id:127,title:"Word Ladder",difficulty:"Hard",url:"https://leetcode.com/problems/word-ladder/"}]},U={name:"Advanced Graphs",templates:[{id:"dijkstra",name:"Dijkstra (shortest path, non-negative)",mnemonic:"Always expand the closest unvisited node.",python:`import heapq
def dijkstra(graph, start):
    dist = {start: 0}
    heap = [(0, start)]
    while heap:
        d, node = heapq.heappop(heap)
        if d > dist[node]:
            continue
        for nb, w in graph[node]:
            nd = d + w
            if nd < dist.get(nb, float('inf')):
                dist[nb] = nd
                heapq.heappush(heap, (nd, nb))
    return dist`,javascript:`${N}

// graph[node] = [[neighbor, weight], ...]
// All edge weights must be nonnegative.
function dijkstra(graph, start) {
  const distances = Array(graph.length).fill(Infinity);
  const heap = new MinHeap();

  distances[start] = 0;
  heap.push([0, start]);

  while (heap.size > 0) {
    const [distance, node] = heap.pop();

    // Skip outdated entries with a worse distance than the best known.
    if (distance > distances[node]) continue;

    for (const [neighbor, weight] of graph[node]) {
      const newDistance = distance + weight;

      if (newDistance < distances[neighbor]) {
        distances[neighbor] = newDistance;
        heap.push([newDistance, neighbor]);
      }
    }
  }

  return distances;
}`,reference:{title:"JavaScript Dijkstra with Min-Heap",description:`Find the shortest distance from the starting node to every node. The heap stores [distance, node] pairs and compares their distances directly.
Use node IDs from 0 to graph.length - 1. Each graph[node] contains [neighbor, weight] pairs, and all weights must be nonnegative. Unreachable nodes keep distance Infinity.`,usage:`// Each connection is [neighbor, weight].
const graph = [
  [[1, 4], [2, 1]], // Node 0
  [[3, 1]],        // Node 1
  [[1, 2], [3, 5]], // Node 2
  [],              // Node 3
];

dijkstra(graph, 0);
// [0, 3, 1, 4]
// Shortest distance from node 0 to each node.`,complexity:"Time: O(V + E log(E + 1)) · Extra space: O(V + E). V = nodes, E = edges; the heap can hold older distance entries."},problemIds:[1631,743,332,1584,778,269,787,1489,2392,2709]}],problems:[{id:1631,title:"Path with Minimum Effort",difficulty:"Medium",url:"https://leetcode.com/problems/path-with-minimum-effort/"},{id:743,title:"Network Delay Time",difficulty:"Medium",url:"https://leetcode.com/problems/network-delay-time/"},{id:332,title:"Reconstruct Itinerary",difficulty:"Hard",url:"https://leetcode.com/problems/reconstruct-itinerary/"},{id:1584,title:"Min Cost to Connect All Points",difficulty:"Medium",url:"https://leetcode.com/problems/min-cost-to-connect-all-points/"},{id:778,title:"Swim In Rising Water",difficulty:"Hard",url:"https://leetcode.com/problems/swim-in-rising-water/"},{id:269,title:"Alien Dictionary",difficulty:"Hard",url:"https://leetcode.com/problems/alien-dictionary/"},{id:787,title:"Cheapest Flights Within K Stops",difficulty:"Medium",url:"https://leetcode.com/problems/cheapest-flights-within-k-stops/"},{id:1489,title:"Find Critical and Pseudo Critical Edges in Minimum Spanning Tree",difficulty:"Hard",url:"https://leetcode.com/problems/find-critical-and-pseudo-critical-edges-in-minimum-spanning-tree/"},{id:2392,title:"Build a Matrix With Conditions",difficulty:"Hard",url:"https://leetcode.com/problems/build-a-matrix-with-conditions/"},{id:2709,title:"Greatest Common Divisor Traversal",difficulty:"Hard",url:"https://leetcode.com/problems/greatest-common-divisor-traversal/"}]},L={name:"1-D Dynamic Programming",templates:[{id:"1d-dp",name:"Bottom-Up 1D DP",mnemonic:"Today = rule applied to yesterday(s).",python:`def climb_stairs(n):
    if n <= 2:
        return n
    dp = [0] * (n + 1)
    dp[1], dp[2] = 1, 2
    for i in range(3, n + 1):
        dp[i] = dp[i-1] + dp[i-2]
    return dp[n]`,javascript:`function climbStairs(n) {
  if (n <= 2) return n;
  const dp = new Array(n + 1).fill(0);
  dp[1] = 1;
  dp[2] = 2;
  for (let i = 3; i <= n; i++) dp[i] = dp[i-1] + dp[i-2];
  return dp[n];
}`,problemIds:[70,746,1137,198,213,5,647,91,322,152,139,300,416,377,279,343,1406]}],problems:[{id:70,title:"Climbing Stairs",difficulty:"Easy",url:"https://leetcode.com/problems/climbing-stairs/"},{id:746,title:"Min Cost Climbing Stairs",difficulty:"Easy",url:"https://leetcode.com/problems/min-cost-climbing-stairs/"},{id:1137,title:"N-th Tribonacci Number",difficulty:"Easy",url:"https://leetcode.com/problems/n-th-tribonacci-number/"},{id:198,title:"House Robber",difficulty:"Medium",url:"https://leetcode.com/problems/house-robber/"},{id:213,title:"House Robber II",difficulty:"Medium",url:"https://leetcode.com/problems/house-robber-ii/"},{id:5,title:"Longest Palindromic Substring",difficulty:"Medium",url:"https://leetcode.com/problems/longest-palindromic-substring/"},{id:647,title:"Palindromic Substrings",difficulty:"Medium",url:"https://leetcode.com/problems/palindromic-substrings/"},{id:91,title:"Decode Ways",difficulty:"Medium",url:"https://leetcode.com/problems/decode-ways/"},{id:322,title:"Coin Change",difficulty:"Medium",url:"https://leetcode.com/problems/coin-change/"},{id:152,title:"Maximum Product Subarray",difficulty:"Medium",url:"https://leetcode.com/problems/maximum-product-subarray/"},{id:139,title:"Word Break",difficulty:"Medium",url:"https://leetcode.com/problems/word-break/"},{id:300,title:"Longest Increasing Subsequence",difficulty:"Medium",url:"https://leetcode.com/problems/longest-increasing-subsequence/"},{id:416,title:"Partition Equal Subset Sum",difficulty:"Medium",url:"https://leetcode.com/problems/partition-equal-subset-sum/"},{id:377,title:"Combination Sum IV",difficulty:"Medium",url:"https://leetcode.com/problems/combination-sum-iv/"},{id:279,title:"Perfect Squares",difficulty:"Medium",url:"https://leetcode.com/problems/perfect-squares/"},{id:343,title:"Integer Break",difficulty:"Medium",url:"https://leetcode.com/problems/integer-break/"},{id:1406,title:"Stone Game III",difficulty:"Hard",url:"https://leetcode.com/problems/stone-game-iii/"}]},H={name:"2-D Dynamic Programming",templates:[{id:"2d-dp",name:"Bottom-Up 2D DP",mnemonic:"Cell = rule applied to neighbors above and left.",python:`def unique_paths(m, n):
    dp = [[1] * n for _ in range(m)]
    for i in range(1, m):
        for j in range(1, n):
            dp[i][j] = dp[i-1][j] + dp[i][j-1]
    return dp[-1][-1]`,javascript:`function uniquePaths(m, n) {
  const dp = Array(m)
    .fill(null)
    .map(() => new Array(n).fill(1));
  for (let i = 1; i < m; i++)
    for (let j = 1; j < n; j++)
      dp[i][j] = dp[i-1][j] + dp[i][j-1];
  return dp[m-1][n-1];
}`,problemIds:[62,63,64,1143,1049,309,518,494,97,877,1140,329,115,72,312,10]}],problems:[{id:62,title:"Unique Paths",difficulty:"Medium",url:"https://leetcode.com/problems/unique-paths/"},{id:63,title:"Unique Paths II",difficulty:"Medium",url:"https://leetcode.com/problems/unique-paths-ii/"},{id:64,title:"Minimum Path Sum",difficulty:"Medium",url:"https://leetcode.com/problems/minimum-path-sum/"},{id:1143,title:"Longest Common Subsequence",difficulty:"Medium",url:"https://leetcode.com/problems/longest-common-subsequence/"},{id:1049,title:"Last Stone Weight II",difficulty:"Medium",url:"https://leetcode.com/problems/last-stone-weight-ii/"},{id:309,title:"Best Time to Buy And Sell Stock With Cooldown",difficulty:"Medium",url:"https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/"},{id:518,title:"Coin Change II",difficulty:"Medium",url:"https://leetcode.com/problems/coin-change-ii/"},{id:494,title:"Target Sum",difficulty:"Medium",url:"https://leetcode.com/problems/target-sum/"},{id:97,title:"Interleaving String",difficulty:"Medium",url:"https://leetcode.com/problems/interleaving-string/"},{id:877,title:"Stone Game",difficulty:"Medium",url:"https://leetcode.com/problems/stone-game/"},{id:1140,title:"Stone Game II",difficulty:"Medium",url:"https://leetcode.com/problems/stone-game-ii/"},{id:329,title:"Longest Increasing Path In a Matrix",difficulty:"Hard",url:"https://leetcode.com/problems/longest-increasing-path-in-a-matrix/"},{id:115,title:"Distinct Subsequences",difficulty:"Hard",url:"https://leetcode.com/problems/distinct-subsequences/"},{id:72,title:"Edit Distance",difficulty:"Medium",url:"https://leetcode.com/problems/edit-distance/"},{id:312,title:"Burst Balloons",difficulty:"Hard",url:"https://leetcode.com/problems/burst-balloons/"},{id:10,title:"Regular Expression Matching",difficulty:"Hard",url:"https://leetcode.com/problems/regular-expression-matching/"}]},D={name:"Greedy",templates:[{id:"sort-and-scan",name:"Sort + Single Pass",mnemonic:"Sort by the right key, then take what fits.",python:`def jump_game(nums):
    reach = 0
    for i, x in enumerate(nums):
        if i > reach:
            return False
        reach = max(reach, i + x)
    return True`,javascript:`function jumpGame(nums) {
  let reach = 0;
  for (let i = 0; i < nums.length; i++) {
    if (i > reach) return false;
    reach = Math.max(reach, i + nums[i]);
  }
  return true;
}`,problemIds:[860,53,918,978,55,45,1871,134,846,649,1899,763,678,135]}],problems:[{id:860,title:"Lemonade Change",difficulty:"Easy",url:"https://leetcode.com/problems/lemonade-change/"},{id:53,title:"Maximum Subarray",difficulty:"Medium",url:"https://leetcode.com/problems/maximum-subarray/"},{id:918,title:"Maximum Sum Circular Subarray",difficulty:"Medium",url:"https://leetcode.com/problems/maximum-sum-circular-subarray/"},{id:978,title:"Longest Turbulent Subarray",difficulty:"Medium",url:"https://leetcode.com/problems/longest-turbulent-subarray/"},{id:55,title:"Jump Game",difficulty:"Medium",url:"https://leetcode.com/problems/jump-game/"},{id:45,title:"Jump Game II",difficulty:"Medium",url:"https://leetcode.com/problems/jump-game-ii/"},{id:1871,title:"Jump Game VII",difficulty:"Medium",url:"https://leetcode.com/problems/jump-game-vii/"},{id:134,title:"Gas Station",difficulty:"Medium",url:"https://leetcode.com/problems/gas-station/"},{id:846,title:"Hand of Straights",difficulty:"Medium",url:"https://leetcode.com/problems/hand-of-straights/"},{id:649,title:"Dota2 Senate",difficulty:"Medium",url:"https://leetcode.com/problems/dota2-senate/"},{id:1899,title:"Merge Triplets to Form Target Triplet",difficulty:"Medium",url:"https://leetcode.com/problems/merge-triplets-to-form-target-triplet/"},{id:763,title:"Partition Labels",difficulty:"Medium",url:"https://leetcode.com/problems/partition-labels/"},{id:678,title:"Valid Parenthesis String",difficulty:"Medium",url:"https://leetcode.com/problems/valid-parenthesis-string/"},{id:135,title:"Candy",difficulty:"Hard",url:"https://leetcode.com/problems/candy/"}]},B={name:"Intervals",templates:[{id:"sort-and-merge",name:"Sort by Start → Merge Overlaps",mnemonic:"Sort, then merge if next.start <= current.end.",python:`def merge(intervals):
    intervals.sort(key=lambda x: x[0])
    merged = [intervals[0]]
    for start, end in intervals[1:]:
        if start <= merged[-1][1]:
            merged[-1][1] = max(merged[-1][1], end)
        else:
            merged.append([start, end])
    return merged`,javascript:`function merge(intervals) {
  intervals.sort((a, b) => a[0] - b[0]);
  const merged = [intervals[0]];
  for (let i = 1; i < intervals.length; i++) {
    const [s, e] = intervals[i];
    if (s <= merged[merged.length-1][1]) {
      merged[merged.length-1][1] = Math.max(merged[merged.length-1][1], e);
    } else {
      merged.push([s, e]);
    }
  }
  return merged;
}`,problemIds:[57,56,435,252,253,2402,1851]}],problems:[{id:57,title:"Insert Interval",difficulty:"Medium",url:"https://leetcode.com/problems/insert-interval/"},{id:56,title:"Merge Intervals",difficulty:"Medium",url:"https://leetcode.com/problems/merge-intervals/"},{id:435,title:"Non Overlapping Intervals",difficulty:"Medium",url:"https://leetcode.com/problems/non-overlapping-intervals/"},{id:252,title:"Meeting Rooms",difficulty:"Easy",url:"https://leetcode.com/problems/meeting-rooms/"},{id:253,title:"Meeting Rooms II",difficulty:"Medium",url:"https://leetcode.com/problems/meeting-rooms-ii/"},{id:2402,title:"Meeting Rooms III",difficulty:"Hard",url:"https://leetcode.com/problems/meeting-rooms-iii/"},{id:1851,title:"Minimum Interval to Include Each Query",difficulty:"Hard",url:"https://leetcode.com/problems/minimum-interval-to-include-each-query/"}]},W={name:"Math & Geometry",templates:[{id:"matrix-inplace",name:"Matrix In-Place Transformation",mnemonic:"Transpose, then reverse — or walk in layers.",python:`def rotate(matrix):
    n = len(matrix)
    # transpose
    for i in range(n):
        for j in range(i + 1, n):
            matrix[i][j], matrix[j][i] = matrix[j][i], matrix[i][j]
    # reverse each row
    for row in matrix:
        row.reverse()`,javascript:`function rotate(matrix) {
  const n = matrix.length;
  for (let i = 0; i < n; i++)
    for (let j = i + 1; j < n; j++)
      [matrix[i][j], matrix[j][i]] = [matrix[j][i], matrix[i][j]];
  for (const row of matrix) row.reverse();
}`,problemIds:[168,1071,2807,867,48,54,73,202,66,13,50,43,2013]}],problems:[{id:168,title:"Excel Sheet Column Title",difficulty:"Easy",url:"https://leetcode.com/problems/excel-sheet-column-title/"},{id:1071,title:"Greatest Common Divisor of Strings",difficulty:"Easy",url:"https://leetcode.com/problems/greatest-common-divisor-of-strings/"},{id:2807,title:"Insert Greatest Common Divisors in Linked List",difficulty:"Medium",url:"https://leetcode.com/problems/insert-greatest-common-divisors-in-linked-list/"},{id:867,title:"Transpose Matrix",difficulty:"Easy",url:"https://leetcode.com/problems/transpose-matrix/"},{id:48,title:"Rotate Image",difficulty:"Medium",url:"https://leetcode.com/problems/rotate-image/"},{id:54,title:"Spiral Matrix",difficulty:"Medium",url:"https://leetcode.com/problems/spiral-matrix/"},{id:73,title:"Set Matrix Zeroes",difficulty:"Medium",url:"https://leetcode.com/problems/set-matrix-zeroes/"},{id:202,title:"Happy Number",difficulty:"Easy",url:"https://leetcode.com/problems/happy-number/"},{id:66,title:"Plus One",difficulty:"Easy",url:"https://leetcode.com/problems/plus-one/"},{id:13,title:"Roman to Integer",difficulty:"Easy",url:"https://leetcode.com/problems/roman-to-integer/"},{id:50,title:"Pow(x, n)",difficulty:"Medium",url:"https://leetcode.com/problems/powx-n/"},{id:43,title:"Multiply Strings",difficulty:"Medium",url:"https://leetcode.com/problems/multiply-strings/"},{id:2013,title:"Detect Squares",difficulty:"Medium",url:"https://leetcode.com/problems/detect-squares/"}]},z={name:"Bit Manipulation",templates:[{id:"xor-tricks",name:"XOR Pairs / Bit Counting",mnemonic:"XOR kills pairs. n & (n-1) drops the lowest 1.",python:`def single_number(nums):
    result = 0
    for x in nums:
        result ^= x
    return result

def hamming_weight(n):
    count = 0
    while n:
        n &= n - 1
        count += 1
    return count`,javascript:`function singleNumber(nums) {
  let result = 0;
  for (const x of nums) result ^= x;
  return result;
}

function hammingWeight(n) {
  let count = 0;
  while (n) {
    n &= n - 1;
    count++;
  }
  return count;
}`,problemIds:[136,191,338,67,190,268,371,7,201,3133]}],problems:[{id:136,title:"Single Number",difficulty:"Easy",url:"https://leetcode.com/problems/single-number/"},{id:191,title:"Number of 1 Bits",difficulty:"Easy",url:"https://leetcode.com/problems/number-of-1-bits/"},{id:338,title:"Counting Bits",difficulty:"Easy",url:"https://leetcode.com/problems/counting-bits/"},{id:67,title:"Add Binary",difficulty:"Easy",url:"https://leetcode.com/problems/add-binary/"},{id:190,title:"Reverse Bits",difficulty:"Easy",url:"https://leetcode.com/problems/reverse-bits/"},{id:268,title:"Missing Number",difficulty:"Easy",url:"https://leetcode.com/problems/missing-number/"},{id:371,title:"Sum of Two Integers",difficulty:"Medium",url:"https://leetcode.com/problems/sum-of-two-integers/"},{id:7,title:"Reverse Integer",difficulty:"Medium",url:"https://leetcode.com/problems/reverse-integer/"},{id:201,title:"Bitwise AND of Numbers Range",difficulty:"Medium",url:"https://leetcode.com/problems/bitwise-and-of-numbers-range/"},{id:3133,title:"Minimum Array End",difficulty:"Medium",url:"https://leetcode.com/problems/minimum-array-end/"}]},se=[j,C,T,F,R,E,O,P,q,A,_,U,L,H,D,B,W,z],G={python:`FUNCTION find shortest distances from the start through nonnegative edges
    Begin with a distance of zero to the start and put it in a min-heap
    While there is a route waiting to be explored:
        Take the route with the smallest distance
        If a shorter route to its endpoint is already known:
            Skip this outdated route
        For each edge leaving its endpoint:
            Extend the route by the cost of this edge
            If this would be the shortest known route to the neighbor:
                Save its distance for that neighbor
                Queue the improved route for exploration
    Return the shortest known distances`,javascript:`CLASS min-heap of routes ordered by distance
    FUNCTION create the heap
        Start with an empty list of routes
    FUNCTION get the size
        Return the number of routes waiting
    FUNCTION insert a route
        Place the route at the end of the heap
        While it has a parent:
            If the parent is already at least as cheap, stop
            Swap the route with its parent and continue upward
    FUNCTION remove the cheapest route
        If the heap is empty, return no route
        Save the root as the cheapest route and take the last entry out
        If entries remain:
            Move the last entry to the root
            While restoring order:
                Compare the entry with each child that exists
                If neither child is cheaper, stop
                Swap with the cheapest child and continue downward
        Return the saved route

FUNCTION find shortest distances from the start through nonnegative edges
    Mark every distance as infinite until a route is found
    Set the start distance to zero and queue the start in a min-heap
    While there is a route waiting to be explored:
        Take the route with the smallest distance
        If a shorter route to its endpoint is already known:
            Skip this outdated route
        For each edge leaving its endpoint:
            Extend the route by the cost of this edge
            If this would be the shortest known route to the neighbor:
                Save its distance for that neighbor
                Queue the improved route for exploration
    Return the distance for every node, keeping infinity for unreachable nodes`},K={"hashmap-counter":{python:`FUNCTION count the occurrences of each value in the input
    Start with an empty record of counts
    For each value in the input:
        Add one occurrence to its count, starting from zero the first time it appears
    Return the count for every value seen`,javascript:`FUNCTION count the occurrences of each value in the input
    Start with an empty record of counts
    For each value in the input:
        Add one occurrence to its count, starting from zero the first time it appears
    Return the count for every value seen`},"converging-pointers":{python:`FUNCTION find two positions in sorted order whose values add up to the target
    Sort the values from smallest to largest
    Start with the smallest and largest remaining values as the candidate pair
    While the two positions are different:
        Add the two candidate values
        If their sum equals the target:
            Return their positions in the sorted list
        If their sum is too small:
            Move past the smaller value to try a larger sum
        Otherwise:
            Move past the larger value to try a smaller sum
    Return an empty list because every candidate pair has been ruled out`,javascript:`FUNCTION find two positions in sorted order whose values add up to the target
    Sort the values from smallest to largest
    Start with the smallest and largest remaining values as the candidate pair
    While the two positions are different:
        Add the two candidate values
        If their sum equals the target:
            Return their positions in the sorted list
        If their sum is too small:
            Move past the smaller value to try a larger sum
        Otherwise:
            Move past the larger value to try a smaller sum
    Return an empty list because every candidate pair has been ruled out`},"variable-window":{python:`FUNCTION find the length of the longest valid window
    Start with an empty window and a best length of zero
    For each new value from left to right:
        Count the new occurrence at the right edge of the window
        While the window breaks the rule:
            Remove one occurrence of its leftmost value
            If this was the last occurrence of that value in the window:
                Remove its entry from the counts
            Move the left edge past the removed occurrence
        If this valid window is the longest seen so far:
            Save its length
    Return the longest valid length`,javascript:`FUNCTION find the length of the longest valid window
    Start with an empty window and a best length of zero
    For each new value from left to right:
        Count the new occurrence at the right edge of the window
        While the window breaks the rule:
            Remove one occurrence of its leftmost value
            If this was the last occurrence of that value in the window:
                Remove its entry from the counts
            Move the left edge past the removed occurrence
        If this valid window is the longest seen so far:
            Save its length
    Return the longest valid length`},"monotonic-stack":{python:`FUNCTION find the first greater value to the right of each position
    Give each position a default answer of negative one
    Keep a stack of positions still waiting for a greater value
    For each position from left to right:
        While the stack has a waiting position whose value is smaller than the current value:
            Remove the most recent such position
            Record the current value as its first greater value
        Add the current position to the stack to await its own answer
    Return the answers in the original input order`,javascript:`FUNCTION find the first greater value to the right of each position
    Give each position a default answer of negative one
    Keep a stack of positions still waiting for a greater value
    For each position from left to right:
        While the stack has a waiting position whose value is smaller than the current value:
            Remove the most recent such position
            Record the current value as its first greater value
        Add the current position to the stack to await its own answer
    Return the answers in the original input order`},"binary-search-answer":{python:`FUNCTION find the target in a sorted list
    Start with the entire list as the search range
    While the range still contains a candidate:
        Inspect the value at the middle position
        If it equals the target:
            Return its position
        If it is smaller than the target:
            Keep only the candidates to its right
        Otherwise:
            Keep only the candidates to its left
    Return negative one because the target is absent`,javascript:`FUNCTION find the target in a sorted list
    Start with the entire list as the search range
    While the range still contains a candidate:
        Inspect the value at the middle position
        If it equals the target:
            Return its position
        If it is smaller than the target:
            Keep only the candidates to its right
        Otherwise:
            Keep only the candidates to its left
    Return negative one because the target is absent`},"dummy-two-pointer":{python:`FUNCTION reverse a linked list starting at its head
    Start with an empty reversed list and the original head as the next node to process
    While a node remains in the original list:
        Save its successor so the rest of the original list stays accessible
        Point the current node back to the head of the reversed list
        Make the current node the new head of the reversed list
        Continue with the saved successor
    Return the head of the reversed list`,javascript:`FUNCTION reverse a linked list starting at its head
    Start with an empty reversed list and the original head as the next node to process
    While a node remains in the original list:
        Save its successor so the rest of the original list stays accessible
        Point the current node back to the head of the reversed list
        Make the current node the new head of the reversed list
        Continue with the saved successor
    Return the head of the reversed list`},"dfs-recurse":{python:`FUNCTION find the depth of the tree rooted at this node
    If there is no node:
        Return a depth of zero
    Find the depths of the left and right subtrees recursively
    Return the deeper of the two depths plus one level for this node`,javascript:`FUNCTION find the depth of the tree rooted at this node
    If there is no node:
        Return a depth of zero
    Find the depths of the left and right subtrees recursively
    Return the deeper of the two depths plus one level for this node`},"top-k-heap":{python:`FUNCTION keep the k largest values
    Start with an empty min-heap, which keeps the smallest retained value at the top
    For each value:
        Insert it into the heap
        If the heap now holds more than k values:
            Remove the smallest retained value
    Return the retained values in heap order`,javascript:`FUNCTION keep the k largest values
    Start with an empty list of retained values
    For each value:
        Add it to the list and sort the retained values from smallest to largest
        If the list now holds more than k values:
            Remove the first value, which is the smallest
    Return the retained values in ascending order`},"choose-recurse-unchoose":{python:`FUNCTION collect every subset of the input
    Start with an empty selection and an empty collection of subsets

    FUNCTION explore the choices starting at a given position
        Save a copy of the current selection as one complete subset
        For each position from the starting position to the end:
            Choose the value at this position
            Explore the choices after this position
            Undo the choice so the next branch starts with the same selection

    Explore from the first position with nothing selected
    Return all the saved subsets`,javascript:`FUNCTION collect every subset of the input
    Start with an empty selection and an empty collection of subsets

    FUNCTION explore the choices starting at a given position
        Save a copy of the current selection as one complete subset
        For each position from the starting position to the end:
            Choose the value at this position
            Explore the choices after this position
            Undo the choice so the next branch starts with the same selection

    Explore from the first position with nothing selected
    Return all the saved subsets`},"trie-insert-search":{python:`CLASS prefix tree
    FUNCTION create the tree
        Start with an empty root representing the empty prefix

    FUNCTION insert a word
        Start at the root
        For each letter in the word:
            If this prefix has no branch for the letter:
                Create that branch
            Follow the branch for the letter
        Mark the final node as the end of a stored word

    FUNCTION look up a word
        Start at the root
        For each letter in the word:
            If there is no branch for the letter:
                Return false because the prefix is missing
            Follow the matching branch
        Return whether a stored word ends at the final node`,javascript:`CLASS prefix tree
    FUNCTION create the tree
        Start with an empty root representing the empty prefix

    FUNCTION insert a word
        Start at the root
        For each letter in the word:
            If this prefix has no branch for the letter:
                Create that branch
            Follow the branch for the letter
        Mark the final node as the end of a stored word

    FUNCTION look up a word
        Start at the root
        For each letter in the word:
            If there is no branch for the letter:
                Return false because the prefix is missing
            Follow the matching branch
        Return whether a stored word ends at the final node`},"bfs-grid":{python:`FUNCTION find the grid cells reachable from the starting cell
    Mark the starting cell as seen and place it in a queue
    While there are cells waiting to be explored:
        Take the cell that has been waiting longest
        For each of its four neighbors above, below, to the left, or to the right:
            If the neighbor is inside the grid and has never been seen:
                Mark it as seen now so no other cell queues it twice
                Add it to the back of the queue
    Return the set of cells reached`,javascript:`FUNCTION find the grid cells reachable from the starting cell
    Mark the starting cell as seen and place it in a queue
    While there are cells waiting to be explored:
        Take the cell that has been waiting longest
        For each of its four neighbors above, below, to the left, or to the right:
            If the neighbor is inside the grid and has never been seen:
                Mark it as seen now so no other cell queues it twice
                Add it to the back of the queue
    Return the set of cells reached`},dijkstra:G,"1d-dp":{python:`FUNCTION count the ways to reach the top using steps of size one or two
    If the staircase has at most two stairs:
        Return the stair count as the number of ways
    Record one way to reach the first stair and two ways to reach the second
    For each higher stair in order:
        Count the ways to arrive with a final single step from the previous stair
        Add the ways to arrive with a final double step from two stairs below
        Store the combined count for this stair
    Return the count for the top stair`,javascript:`FUNCTION count the ways to reach the top using steps of size one or two
    If the staircase has at most two stairs:
        Return the stair count as the number of ways
    Record one way to reach the first stair and two ways to reach the second
    For each higher stair in order:
        Count the ways to arrive with a final single step from the previous stair
        Add the ways to arrive with a final double step from two stairs below
        Store the combined count for this stair
    Return the count for the top stair`},"2d-dp":{python:`FUNCTION count paths across a grid when each move goes right or down
    Start each cell with one path, the correct count along the top and left edges
    For each row below the top edge:
        For each column past the left edge:
            Count paths to this cell by adding the paths from above and from the left
    Return the path count at the bottom-right corner`,javascript:`FUNCTION count paths across a grid when each move goes right or down
    Start each cell with one path, the correct count along the top and left edges
    For each row below the top edge:
        For each column past the left edge:
            Count paths to this cell by adding the paths from above and from the left
    Return the path count at the bottom-right corner`},"sort-and-scan":{python:`FUNCTION decide whether the last position is reachable
    Start with only the first position known to be reachable
    For each position from the beginning:
        If this position lies beyond the farthest reachable position:
            Return false because every possible earlier jump falls short
        See how far the longest jump from this position can land
        Extend the reachable range if that landing is farther
    Return true because the scan reached the end`,javascript:`FUNCTION decide whether the last position is reachable
    Start with only the first position known to be reachable
    For each position from the beginning:
        If this position lies beyond the farthest reachable position:
            Return false because every possible earlier jump falls short
        See how far the longest jump from this position can land
        Extend the reachable range if that landing is farther
    Return true because the scan reached the end`},"sort-and-merge":{python:`FUNCTION merge overlapping intervals
    Sort the intervals by their start
    Start the merged list with the first interval
    For each remaining interval:
        If it starts at or before the end of the last merged interval:
            Extend that merged interval to the later of the two ends
        Otherwise:
            Begin a separate merged interval with this one
    Return the merged intervals in order`,javascript:`FUNCTION merge overlapping intervals
    Sort the intervals by their start
    Start the merged list with the first interval
    For each remaining interval:
        If it starts at or before the end of the last merged interval:
            Extend that merged interval to the later of the two ends
        Otherwise:
            Begin a separate merged interval with this one
    Return the merged intervals in order`},"matrix-inplace":{python:`FUNCTION rotate a square matrix a quarter turn clockwise
    For each row:
        For each cell above the main diagonal in that row:
            Swap it with its reflection across the diagonal to exchange rows and columns
    For each row of the transposed matrix:
        Reverse its values to finish the clockwise rotation`,javascript:`FUNCTION rotate a square matrix a quarter turn clockwise
    For each row:
        For each cell above the main diagonal in that row:
            Swap it with its reflection across the diagonal to exchange rows and columns
    For each row of the transposed matrix:
        Reverse its values to finish the clockwise rotation`},"xor-tricks":{python:`FUNCTION find the number that appears only once
    Start with zero as the running exclusive-or result
    For each number:
        Combine it with the result using exclusive-or so matching pairs cancel
    Return the number left after all pairs cancel

FUNCTION count the one-bits in a number
    Start with zero bits counted
    While the number still has a one-bit:
        Clear its lowest remaining one-bit
        Count the bit just removed
    Return the total number of bits removed`,javascript:`FUNCTION find the number that appears only once
    Start with zero as the running exclusive-or result
    For each number:
        Combine it with the result using exclusive-or so matching pairs cancel
    Return the number left after all pairs cancel

FUNCTION count the one-bits in a number
    Start with zero bits counted
    While the number still has a one-bit:
        Clear its lowest remaining one-bit
        Count the bit just removed
    Return the total number of bits removed`}},V=p.lazy(()=>w(()=>import("./NeetCodeSolution-DsaQeE2l.js"),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14])));function $(t){return t==="Easy"?"text-emerald-400 light:text-emerald-700":t==="Medium"?"text-amber-400 light:text-amber-700":"text-red-400 light:text-red-700"}function Q({problem:t,language:r,inApp:o,open:n,onToggle:d}){const a=I(t.id),s=t.solution,l=!!a||!!s;return e.jsxs("div",{className:"neetcode-problem min-w-0 border-b border-gray-800 light:border-gray-200",children:[e.jsxs("div",{className:"w-full flex items-center gap-2 py-3",children:[e.jsxs("span",{className:"text-xs text-gray-500 light:text-gray-500 font-mono w-10 shrink-0",children:["#",t.id]}),e.jsx("button",{type:"button",onClick:l?d:void 0,disabled:!l,"aria-expanded":n,"aria-label":l?n?"Collapse solution":"Expand solution":void 0,className:`flex-1 min-w-0 truncate text-left text-sm transition-colors ${l?"text-gray-200 light:text-gray-800 hover:text-blue-300 light:hover:text-blue-700 cursor-pointer":"text-gray-200 light:text-gray-800 cursor-default"}`,children:t.title}),e.jsx("span",{className:`text-xs font-medium ${$(t.difficulty)}`,children:t.difficulty}),k(t.id)&&e.jsx(f,{to:`/practice/${t.id}`,className:"py-2 text-xs font-medium text-cyan-400 light:text-cyan-700","aria-label":`Practice ${t.title} in ${r==="python"?"Python":"JavaScript"}`,children:"Practice"}),e.jsx("a",{href:t.url,target:"_blank",rel:"noreferrer",className:"text-xs text-blue-400 light:text-blue-700 hover:text-blue-300 light:hover:text-blue-600 underline",title:"Open on LeetCode",children:"LC"}),o?e.jsx(f,{to:`/problem/${t.id}`,className:"text-gray-500 light:text-gray-500 hover:text-gray-200 light:hover:text-gray-800 text-xs w-4 text-right",title:"Open problem page","aria-label":"Open problem page",children:"▸"}):e.jsx("span",{className:"text-[10px] text-gray-600 light:text-gray-500 italic w-4 text-right",children:"—"})]}),n&&l&&e.jsx("div",{className:"neetcode-solution min-w-0 border-t border-gray-800 light:border-gray-200 py-4",children:a?e.jsx(p.Suspense,{fallback:e.jsx("p",{role:"status",className:"text-xs text-gray-400 light:text-gray-600",children:"Loading solution…"}),children:e.jsx(V,{id:t.id,language:r})}):s&&e.jsxs("div",{className:"space-y-3",children:[s.explanation&&e.jsx("p",{className:"text-xs text-gray-400 light:text-gray-600 leading-relaxed",children:s.explanation}),e.jsx(m,{code:r==="python"?s.python:s.javascript,language:r})]})})]})}function b({reference:t,code:r}){return e.jsxs("section",{"aria-label":t.title,className:"min-w-0 space-y-3 pt-3",children:[e.jsx("h3",{className:"text-base font-semibold text-white light:text-gray-900",children:t.title}),e.jsx("p",{className:"text-xs text-gray-300 light:text-gray-700 leading-relaxed whitespace-pre-line",children:t.description}),e.jsx(m,{code:r,language:"javascript"}),e.jsx("h4",{className:"text-sm font-semibold text-white light:text-gray-900",children:"Usage"}),e.jsx(m,{code:t.usage,language:"javascript"}),e.jsx("p",{className:"text-xs text-gray-500 light:text-gray-500",children:t.complexity})]})}function J({template:t,problems:r,language:o,tab:n,setTab:d,inAppIds:a,isProblemOpen:s,onToggleProblem:l}){const c=t.problemIds.map(i=>r.find(u=>u.id===i)).filter(i=>!!i);return e.jsxs("div",{className:"neetcode-template min-w-0",children:[e.jsxs("div",{className:"py-3",children:[e.jsx("h3",{className:"text-base font-semibold text-white light:text-gray-900",children:t.name}),e.jsxs("p",{className:"text-xs text-sky-300 light:text-sky-700 italic mt-1",children:["“",t.mnemonic,"”"]})]}),e.jsx("div",{className:"flex border-b border-gray-800 light:border-gray-200",children:["pseudocode","code"].map(i=>e.jsx("button",{onClick:()=>d(i),"aria-pressed":n===i,className:`flex-1 px-4 py-2 text-xs font-medium capitalize transition-colors ${n===i?"text-blue-400 light:text-blue-700 border-b-2 border-blue-400 bg-blue-950/20 light:bg-blue-50":"text-gray-500 light:text-gray-500 hover:text-gray-300 light:hover:text-gray-700"}`,children:i==="pseudocode"?"Pseudocode":o==="python"?"Python":"JavaScript"},i))}),e.jsx("div",{className:"min-w-0 py-3",children:n==="pseudocode"?e.jsx(x,{label:"Template pseudocode",text:K[t.id][o]}):o==="javascript"&&t.reference?e.jsx(b,{reference:t.reference,code:t.javascript}):e.jsx(m,{code:o==="python"?t.python:t.javascript,language:o})}),e.jsxs("div",{className:"min-w-0 border-t border-gray-800 light:border-gray-200 pt-4",children:[e.jsxs("h4",{className:"text-xs font-semibold text-blue-300 light:text-blue-700 uppercase tracking-wider mb-3",children:["Questions solved by this template (",c.length,")"]}),e.jsx("div",{className:"min-w-0",children:c.map(i=>e.jsx(Q,{problem:i,language:o,inApp:a.has(i.id),open:s(i.id),onToggle:()=>l(i.id)},i.id))})]})]})}function X({topic:t,language:r,tab:o,setTab:n,inAppIds:d,expanded:a,onToggle:s,isProblemOpen:l,onToggleProblem:c}){return e.jsxs("div",{className:"neetcode-topic min-w-0",children:[e.jsxs("button",{onClick:s,className:"w-full flex items-center justify-between gap-3 py-3 border-b border-gray-800 light:border-gray-200 hover:bg-gray-800/50 light:hover:bg-gray-100 transition-colors text-left",children:[e.jsxs("div",{children:[e.jsx("h2",{className:"text-lg font-bold text-white light:text-gray-900",children:t.name}),e.jsxs("p",{className:"text-xs text-gray-500 light:text-gray-500 mt-1",children:[t.templates.length," template",t.templates.length===1?"":"s"," ·"," ",t.problems.length," problem",t.problems.length===1?"":"s"]})]}),e.jsx("svg",{className:`w-4 h-4 text-gray-500 light:text-gray-500 transition-transform ${a?"rotate-180":""}`,fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M19 9l-7 7-7-7"})})]}),a&&e.jsxs("div",{className:"min-w-0 space-y-6",children:[t.reference&&e.jsx(b,{reference:t.reference,code:t.reference.javascript}),t.templates.map(i=>e.jsx(J,{template:i,problems:t.problems,language:r,tab:o,setTab:n,inAppIds:d,isProblemOpen:l,onToggleProblem:c},i.id))]})]})}function ne({topics:t,storagePrefix:r,title:o,description:n}){const[d,a]=M(),[s,l]=y(`${r}-template-tab`,"pseudocode"),c=p.useMemo(()=>new Set(v.map(h=>h.id)),[]),i=g(`${r}-open-topics`),u=g(`${r}-open-problems`);return e.jsxs("div",{className:"neetcode-page min-w-0 space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"text-2xl font-bold text-white light:text-gray-900",children:o}),e.jsx("p",{className:"text-gray-400 light:text-gray-600 mt-1 text-sm",children:n}),e.jsx("p",{className:"text-gray-500 light:text-gray-500 mt-1 text-xs",children:"Complexities assume O(1) arithmetic and FIFO queue operations, expected O(1) hash lookups, and amortized O(1) array append."})]}),e.jsx(S,{language:d,setLanguage:a})]}),e.jsx("div",{className:"space-y-3",children:t.map(h=>e.jsx(X,{topic:h,language:d,tab:s==="code"?"code":"pseudocode",setTab:l,inAppIds:c,expanded:i.isOpen(h.name),onToggle:()=>i.toggle(h.name),isProblemOpen:u.isOpen,onToggleProblem:u.toggle},h.name))})]})}export{ne as N,se as n};
