const t={501:{pseudocode:{javascript:`FUNCTION find mode(root)
    Start with no entries on stack
    Set node to root
    Reserve prev for a value
    Set run to 0
    Start best at 0 to track the best result found so far
    Set modes to an empty list
    While node exists or stack is not empty:
        While node exists:
            Put node on top of stack
            Set node to node’s left
        Remove the next item from the top of stack and call it node
        Set run to run plus 1 if the value in node equals prev, otherwise 1
        If run is greater than the best result found so far:
            Set best to run
            Set modes to a list containing the value in node
        Otherwise if run equals best:
            Append the value in node to modes
        Remember the value in node as prev before moving on
        Set node to node’s right
    Return modes`,python:`FUNCTION findMode(root)
    FUNCTION dfs(root)
        If root has no value:
            Return to the caller
        Use mx, prev, ans, and cnt from the enclosing function
        Explore with dfs using root set to the left child of root
        Set cnt to cnt plus 1 if prev equals the value at root, otherwise 1
        If cnt is greater than mx:
            Set ans to a list containing the value at root
            Set mx to cnt
        Otherwise, if cnt equals mx:
            Append the value at root to ans
        Set prev to the value at root
        Explore with dfs using root set to the right child of root

    Start prev at no value
    Set mx and cnt to 0
    Collect the answers in an initially empty list called ans
    Explore with dfs using root
    Return ans`},javascript:{language:"javascript",label:"JavaScript",code:`function findMode(root) {
    const stack = [];
    let node = root, prev, run = 0, best = 0, modes = [];
    while (node || stack.length) {
      while (node) {
        stack.push(node);
        node = node.left;
      }
      node = stack.pop();
      run = node.val === prev ? run + 1 : 1;
      if (run > best) {
        best = run;
        modes = [node.val];
      } else if (run === best) {
        modes.push(node.val);
      }
      prev = node.val;
      node = node.right;
    }
    return modes;
  }`,sourceId:"doocs"},adaptedFrom:"Python 3"},513:{pseudocode:{javascript:`FUNCTION find bottom left value(root)
    Set ans to 0
    Set q to a list containing root
    While q is not empty:
        Set ans to the value in the first entry of q
        Set i to the length of q
        While i, decreasing i by one after each pass:
            Remove the next item from the front of q and call it node
            If node’s left:
                Add node’s left at the back of q to process later
            If node’s right:
                Add node’s right at the back of q to process later
    Return ans`,python:`FUNCTION findBottomLeftValue(root)
    Set q to a double-ended queue containing the values in a list containing root
    Start ans at 0

    While q is not empty:
        Set ans to the first entry in q’s val

        Repeat the length of q times:
            Take the next item from the front of q as node
            If the left child of node exists:
                Queue the left child of node at the back of q
            If the right child of node exists:
                Queue the right child of node at the back of q
    Return ans`},javascript:{language:"javascript",label:"JavaScript",code:`/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     val: number
 *     left: TreeNode | null
 *     right: TreeNode | null
 *     constructor(val?: number, left?: TreeNode | null, right?: TreeNode | null) {
 *         this.val = (val===undefined ? 0 : val)
 *         this.left = (left===undefined ? null : left)
 *         this.right = (right===undefined ? null : right)
 *     }
 * }
 */
function findBottomLeftValue(root) {
    let ans = 0;
    const q = [root];
    while (q.length) {
        ans = q[0].val;
        for (let i = q.length; i; --i) {
            const node = q.shift();
            if (node.left) {
                q.push(node.left);
            }
            if (node.right) {
                q.push(node.right);
            }
        }
    }
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},515:{pseudocode:{javascript:`FUNCTION largest values(root)
    Start ans with no collected answers
    If root is missing:
        Return ans
    Set q to a list containing root
    While q is not empty:
        Set nq to an empty list
        Set x to negative infinity
        For each val set to val, left set to left and right set to right in q:
            Update x only if val is larger
            If left:
                Append left to nq
            If right:
                Append right to nq
        Include x in ans
        Set the length of q to 0
        Add all entries of nq at the back of q to process later
    Return ans`,python:`FUNCTION largestValues(root)
    Collect the answers in an initially empty list called ans
    If root has no value:
        Return ans
    Set q to a double-ended queue containing the values in a list containing root

    While q is not empty:
        Set x to negative inf

        Repeat the length of q times:
            Take the next item from the front of q as node
            Keep the value at node as x if it is larger than the current value
            If the left child of node exists:
                Queue the left child of node at the back of q
            If the right child of node exists:
                Queue the right child of node at the back of q
        Append x to ans
    Return ans`},javascript:{language:"javascript",label:"JavaScript",code:`/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     val: number
 *     left: TreeNode | null
 *     right: TreeNode | null
 *     constructor(val?: number, left?: TreeNode | null, right?: TreeNode | null) {
 *         this.val = (val===undefined ? 0 : val)
 *         this.left = (left===undefined ? null : left)
 *         this.right = (right===undefined ? null : right)
 *     }
 * }
 */
function largestValues(root) {
    const ans = [];
    if (!root) {
        return ans;
    }
    const q = [root];
    while (q.length) {
        const nq = [];
        let x = -Infinity;
        for (const { val, left, right } of q) {
            x = Math.max(x, val);
            if (left) {
                nq.push(left);
            }
            if (right) {
                nq.push(right);
            }
        }
        ans.push(x);
        q.length = 0;
        q.push(...nq);
    }
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},563:{pseudocode:{javascript:`FUNCTION find tilt(root)
    Set ans to 0
    FUNCTION dfs(root)
        If root is missing:
            Return 0
        Assign simultaneously: l receives the answer from exploring root’s left, r receives the answer from exploring root’s right
        Add the absolute value of l minus r to ans
        Return (l plus r) plus the value in root
    Explore the choices from root
    Return ans`,python:`FUNCTION findTilt(root)
    FUNCTION dfs(root)
        If root has no value:
            Return 0
        Set l to the result of exploring with dfs using root set to the left child of root and r to the result of exploring with dfs using root set to the right child of root
        Use ans from the enclosing function
        Add the absolute value of l minus r to ans
        Return (l plus r) plus the value at root

    Start ans at 0
    Explore with dfs using root
    Return ans`},javascript:{language:"javascript",label:"JavaScript",code:`/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     val: number
 *     left: TreeNode | null
 *     right: TreeNode | null
 *     constructor(val?: number, left?: TreeNode | null, right?: TreeNode | null) {
 *         this.val = (val===undefined ? 0 : val)
 *         this.left = (left===undefined ? null : left)
 *         this.right = (right===undefined ? null : right)
 *     }
 * }
 */
function findTilt(root) {
    let ans = 0;
    const dfs = (root) => {
        if (!root) {
            return 0;
        }
        const [l, r] = [dfs(root.left), dfs(root.right)];
        ans += Math.abs(l - r);
        return l + r + root.val;
    };
    dfs(root);
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},589:{pseudocode:{javascript:`FUNCTION preorder(root)
    Start ans with no collected answers
    FUNCTION dfs(root)
        If root is missing:
            Return to the caller
        Include the value in root in ans
        For each child in root’s children:
            Explore the choices from child
    Explore the choices from root
    Return ans`,python:`FUNCTION preorder(root)
    FUNCTION dfs(root)
        If root has no value:
            Return to the caller
        Append root’s val to ans

        For each child in root’s children:
            Explore with dfs using root set to child

    Collect the answers in an initially empty list called ans
    Explore with dfs using root
    Return ans`},javascript:{language:"javascript",label:"JavaScript",code:`/**
 * Definition for node.
 * class Node {
 *     val: number
 *     children: Node[]
 *     constructor(val?: number) {
 *         this.val = (val===undefined ? 0 : val)
 *         this.children = []
 *     }
 * }
 */
function preorder(root) {
    const ans = [];
    const dfs = (root) => {
        if (!root) {
            return;
        }
        ans.push(root.val);
        for (const child of root.children) {
            dfs(child);
        }
    };
    dfs(root);
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},606:{pseudocode:{javascript:`FUNCTION tree2str(root)
    If root equals nothing:
        Return an empty string
    If root’s left equals nothing and root’s right equals nothing:
        Return the text formed by joining the value in root
    Return the text formed by joining the value in root, “(”, the result of tree2str with root’s left if root’s left, otherwise an empty string, “)” and the text formed by joining “(”, the result of tree2str with root’s right and “)” if root’s right, otherwise an empty string`,python:`FUNCTION tree2str(root)
    FUNCTION dfs(root)
        If root has no value:
            Return empty text
        If the left child of root has no value and the right child of root has no value:
            Return the value at root as text
        If the right child of root has no value:
            Return text formed by joining the text of the value at root, "(", the text of the result of exploring with dfs using root set to the left child of root, and ")"
        Return text formed by joining the text of the value at root, "(", the text of the result of exploring with dfs using root set to the left child of root, ")(", the text of the result of exploring with dfs using root set to the right child of root, and ")"

    Return the result of exploring with dfs using root`},javascript:{language:"javascript",label:"JavaScript",code:`/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     val: number
 *     left: TreeNode | null
 *     right: TreeNode | null
 *     constructor(val?: number, left?: TreeNode | null, right?: TreeNode | null) {
 *         this.val = (val===undefined ? 0 : val)
 *         this.left = (left===undefined ? null : left)
 *         this.right = (right===undefined ? null : right)
 *     }
 * }
 */
function tree2str(root) {
    if (root == null) {
        return '';
    }
    if (root.left == null && root.right == null) {
        return \`\${root.val}\`;
    }
    return \`\${root.val}(\${root.left ? tree2str(root.left) : ''})\${root.right ? \`(\${tree2str(root.right)})\` : ''}\`;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},669:{pseudocode:{javascript:`FUNCTION trim bst(root, low, high)
    FUNCTION dfs(root)
        If root is missing:
            Return root
        If the value in root is less than low:
            Return the answer from exploring root’s right
        If the value in root is greater than high:
            Return the answer from exploring root’s left
        Set root’s left to the answer from exploring root’s left
        Set root’s right to the answer from exploring root’s right
        Return root
    Return the answer from exploring root`,python:`FUNCTION trimBST(root, low, high)
    FUNCTION dfs(root)
        If root has no value:
            Return root
        If the value at root is greater than high:
            Return the result of exploring with dfs using root set to the left child of root
        If the value at root is less than low:
            Return the result of exploring with dfs using root set to the right child of root
        Set the left child of root to the result of exploring with dfs using root set to the left child of root
        Set the right child of root to the result of exploring with dfs using root set to the right child of root
        Return root

    Return the result of exploring with dfs using root`}},671:{pseudocode:{javascript:`FUNCTION find second minimum value(root)
    Set ans to negative 1
    Set v to the value in root
    FUNCTION dfs(root)
        If root is missing:
            Return to the caller
        Explore the choices from root’s left
        Explore the choices from root’s right
        If the value in root is greater than v:
            If ans equals negative 1 or ans is greater than the value in root:
                Set ans to the value in root
    Explore the choices from root
    Return ans`,python:`FUNCTION findSecondMinimumValue(root)
    FUNCTION dfs(root)
        If root exists:
            Explore with dfs using root set to the left child of root
            Explore with dfs using root set to the right child of root
            Use ans and v from the enclosing function
            If the value at root is greater than v:
                Set ans to the value at root if ans equals negative 1, otherwise the lesser of ans and the value at root

    Set ans to negative 1 and v to the value at root
    Explore with dfs using root
    Return ans`}},687:{pseudocode:{javascript:`FUNCTION longest univalue path(root)
    Set ans to 0
    FUNCTION dfs(root)
        If root is missing:
            Return 0
        Assign simultaneously: l receives the answer from exploring root’s left, r receives the answer from exploring root’s right
        Set l to l plus 1 if root’s left and the value in root’s left equals the value in root, otherwise 0
        Set r to r plus 1 if root’s right and the value in root’s right equals the value in root, otherwise 0
        Update ans only if l plus r is larger
        Return the greater of l and r
    Explore the choices from root
    Return ans`,python:`FUNCTION longestUnivaluePath(root)
    FUNCTION dfs(root)
        If root has no value:
            Return 0
        Set l to the result of exploring with dfs using root set to the left child of root and r to the result of exploring with dfs using root set to the right child of root
        Set l to l plus 1 if the left child of root and the left child of root’s val equals the value at root, otherwise 0
        Set r to r plus 1 if the right child of root and the right child of root’s val equals the value at root, otherwise 0
        Use ans from the enclosing function
        Keep l plus r as ans if it is larger than the current value
        Return the greater of l and r

    Start ans at 0
    Explore with dfs using root
    Return ans`}},865:{pseudocode:{javascript:`FUNCTION subtree with all deepest(root)
    FUNCTION dfs(root)
        If root is missing:
            Return a list containing nothing and 0
        Unpack the answer from exploring root’s left into l, ld, in order
        Unpack the answer from exploring root’s right into r, rd, in order
        If ld is greater than rd:
            Return a list containing l and ld plus 1
        If ld is less than rd:
            Return a list containing r and rd plus 1
        Return a list containing root and ld plus 1
    Return the first entry of the answer from exploring root`,python:`FUNCTION subtreeWithAllDeepest(root)
    FUNCTION dfs(root)
        If root has no value:
            Return a tuple containing no value and 0
        Unpack the result of exploring with dfs using root set to the left child of root into l and ld, in order
        Unpack the result of exploring with dfs using root set to the right child of root into r and rd, in order
        If ld is greater than rd:
            Return a tuple containing l and ld plus 1
        If ld is less than rd:
            Return a tuple containing r and rd plus 1
        Return a tuple containing root and ld plus 1

    Return the result of exploring with dfs using root at 0`},javascript:{language:"javascript",label:"JavaScript",code:`/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     val: number
 *     left: TreeNode | null
 *     right: TreeNode | null
 *     constructor(val?: number, left?: TreeNode | null, right?: TreeNode | null) {
 *         this.val = (val===undefined ? 0 : val)
 *         this.left = (left===undefined ? null : left)
 *         this.right = (right===undefined ? null : right)
 *     }
 * }
 */
function subtreeWithAllDeepest(root) {
    const dfs = (root) => {
        if (!root) {
            return [null, 0];
        }
        const [l, ld] = dfs(root.left);
        const [r, rd] = dfs(root.right);
        if (ld > rd) {
            return [l, ld + 1];
        }
        if (ld < rd) {
            return [r, rd + 1];
        }
        return [root, ld + 1];
    };
    return dfs(root)[0];
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},872:{pseudocode:{javascript:`FUNCTION leaf similar(root1, root2)
    Set l1 to an empty list
    Set l2 to an empty list
    FUNCTION dfs(root, nums)
        If root’s left equals root’s right:
            Append the value in root to nums
            Return to the caller
        Root’s left if its test fails, otherwise the answer from exploring root’s left and nums
        Root’s right if its test fails, otherwise the answer from exploring root’s right and nums
    Explore the choices from root1 and l1
    Explore the choices from root2 and l2
    Return whether l1 joined with “,” between entries equals l2 joined with “,” between entries`,python:`FUNCTION leafSimilar(root1, root2)
    FUNCTION dfs(root, nums)
        If the left child of root equals the right child of root:
            Append the value at root to nums
            Return to the caller
        If the left child of root exists:
            Explore with dfs using root set to the left child of root and nums
        If the right child of root exists:
            Explore with dfs using root set to the right child of root and nums

    Set l1 to an empty list and l2 to an empty list
    Explore with dfs using root set to root1 and nums set to l1
    Explore with dfs using root set to root2 and nums set to l2
    Return l1 equals l2`}},897:{pseudocode:{javascript:`FUNCTION increasing bst(root)
    Set dummy to a new TreeNode using the result of assigning right the value root
    Remember dummy as prev before moving on
    FUNCTION dfs(root)
        If root is missing:
            Return to the caller
        Explore the choices from root’s left
        Set prev’s right to root
        Set root’s left to nothing
        Remember root as prev before moving on
        Explore the choices from root’s right
    Explore the choices from root
    Return dummy’s right`,python:`FUNCTION increasingBST(root)
    FUNCTION dfs(root)
        If root has no value:
            Return to the caller
        Use prev from the enclosing function
        Explore with dfs using root set to the left child of root
        Set prev’s right to root
        Start the left child of root at no value
        Set prev to root
        Explore with dfs using root set to the right child of root

    Set dummy and prev to a new TreeNode with right set to root
    Explore with dfs using root
    Return the right child of dummy`},javascript:{language:"javascript",label:"JavaScript",code:`/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     val: number
 *     left: TreeNode | null
 *     right: TreeNode | null
 *     constructor(val?: number, left?: TreeNode | null, right?: TreeNode | null) {
 *         this.val = (val===undefined ? 0 : val)
 *         this.left = (left===undefined ? null : left)
 *         this.right = (right===undefined ? null : right)
 *     }
 * }
 */
function increasingBST(root) {
    const dummy = new TreeNode((right = root));
    let prev = dummy;
    const dfs = (root) => {
        if (!root) {
            return;
        }
        dfs(root.left);
        prev.right = root;
        root.left = null;
        prev = root;
        dfs(root.right);
    };
    dfs(root);
    return dummy.right;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},965:{pseudocode:{javascript:`FUNCTION is unival tree(root)
    Set x to the value in root
    FUNCTION dfs(root)
        If root is missing:
            Return true
        Return the value in root equals x if its test fails, otherwise the answer from exploring root’s left if its test fails, otherwise the answer from exploring root’s right
    Return the answer from exploring root`,python:`FUNCTION isUnivalTree(root)
    FUNCTION dfs(root)
        If root has no value:
            Return true
        Return the value at root equals x and the result of exploring with dfs using root set to the left child of root and the result of exploring with dfs using root set to the right child of root

    Set x to the value at root
    Return the result of exploring with dfs using root`},javascript:{language:"javascript",label:"JavaScript",code:`/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     val: number
 *     left: TreeNode | null
 *     right: TreeNode | null
 *     constructor(val?: number, left?: TreeNode | null, right?: TreeNode | null) {
 *         this.val = (val===undefined ? 0 : val)
 *         this.left = (left===undefined ? null : left)
 *         this.right = (right===undefined ? null : right)
 *     }
 * }
 */
function isUnivalTree(root) {
    const x = root.val;
    const dfs = (root) => {
        if (!root) {
            return true;
        }
        return root.val === x && dfs(root.left) && dfs(root.right);
    };
    return dfs(root);
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},993:{pseudocode:{javascript:`FUNCTION is cousins(root, x, y)
    Assign simultaneously: d1 receives 0, d2 receives 0
    Assign simultaneously: p1 receives nothing, p2 receives nothing
    Set q to a list containing a list containing root and nothing
    Set depth to 0
    While q is not empty, increasing depth by one after each pass:
        Set t to an empty list
        For each node, parent in q:
            If the value in node equals x:
                Assign simultaneously: d1 receives depth, p1 receives parent
            Otherwise if the value in node equals y:
                Assign simultaneously: d2 receives depth, p2 receives parent
            If node’s left:
                Append a list containing node’s left and node to t
            If node’s right:
                Append a list containing node’s right and node to t
        The items removed from q, starting at 0, removing the length of q entries and inserting all entries of t
    Return whether d1 equals d2 and p1 differs from p2`,python:`FUNCTION isCousins(root, x, y)
    Set q to a double-ended queue containing the values in a list containing a tuple containing root and no value
    Start depth at 0
    Set p1 and p2 to no value
    Set d1 and d2 to no value

    While q is not empty:
        Repeat the length of q times:
            Unpack the first item removed from q into node and parent, in order
            If the value at node equals x:
                Set p1 to parent and d1 to depth
            Otherwise, if the value at node equals y:
                Set p2 to parent and d2 to depth
            If the left child of node exists:
                Queue a tuple containing the left child of node and node at the back of q
            If the right child of node exists:
                Queue a tuple containing the right child of node and node at the back of q
        Add 1 to depth
    Return p1 differs from p2 and d1 equals d2`},javascript:{language:"javascript",label:"JavaScript",code:`/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     val: number
 *     left: TreeNode | null
 *     right: TreeNode | null
 *     constructor(val?: number, left?: TreeNode | null, right?: TreeNode | null) {
 *         this.val = (val===undefined ? 0 : val)
 *         this.left = (left===undefined ? null : left)
 *         this.right = (right===undefined ? null : right)
 *     }
 * }
 */
function isCousins(root, x, y) {
    let [d1, d2] = [0, 0];
    let [p1, p2] = [null, null];
    const q = [[root, null]];
    for (let depth = 0; q.length > 0; ++depth) {
        const t = [];
        for (const [node, parent] of q) {
            if (node.val === x) {
                [d1, p1] = [depth, parent];
            }
            else if (node.val === y) {
                [d2, p2] = [depth, parent];
            }
            if (node.left) {
                t.push([node.left, node]);
            }
            if (node.right) {
                t.push([node.right, node]);
            }
        }
        q.splice(0, q.length, ...t);
    }
    return d1 === d2 && p1 !== p2;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1305:{pseudocode:{javascript:`FUNCTION get all elements(root1, root2)
    FUNCTION dfs(root, nums)
        If root is missing:
            Return to the caller
        Explore the choices from root’s left and nums
        Append the value in root to nums
        Explore the choices from root’s right and nums
    Set a to an empty list
    Set b to an empty list
    Explore the choices from root1 and a
    Explore the choices from root2 and b
    Assign simultaneously: m receives the length of a, n receives the length of b
    Start ans with no collected answers
    Assign simultaneously: i receives 0, j receives 0
    While i is less than m and j is less than n:
        If the entry in a at i is less than the entry in b at j:
            Include the entry in a at (the value of i before increasing it by one) in ans
        Otherwise:
            Include the entry in b at (the value of j before increasing it by one) in ans
    While i is less than m:
        Include the entry in a at (the value of i before increasing it by one) in ans
    While j is less than n:
        Include the entry in b at (the value of j before increasing it by one) in ans
    Return ans`,python:`FUNCTION getAllElements(root1, root2)
    FUNCTION dfs(root, nums)
        If root has no value:
            Return to the caller
        Explore with dfs using root set to the left child of root and nums
        Append the value at root to nums
        Explore with dfs using root set to the right child of root and nums

    Set a to an empty list and b to an empty list
    Explore with dfs using root set to root1 and nums set to a
    Explore with dfs using root set to root2 and nums set to b
    Set m to the length of a and n to the length of b
    Set i and j to 0
    Collect the answers in an initially empty list called ans

    While i is less than m and j is less than n:
        If a at i is at most b at j:
            Append a at i to ans
            Move i one position forward
        Otherwise:
            Append b at j to ans
            Move j one position forward

    While i is less than m:
        Append a at i to ans
        Move i one position forward

    While j is less than n:
        Append b at j to ans
        Move j one position forward
    Return ans`},javascript:{language:"javascript",label:"JavaScript",code:`/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     val: number
 *     left: TreeNode | null
 *     right: TreeNode | null
 *     constructor(val?: number, left?: TreeNode | null, right?: TreeNode | null) {
 *         this.val = (val===undefined ? 0 : val)
 *         this.left = (left===undefined ? null : left)
 *         this.right = (right===undefined ? null : right)
 *     }
 * }
 */
function getAllElements(root1, root2) {
    const dfs = (root, nums) => {
        if (!root) {
            return;
        }
        dfs(root.left, nums);
        nums.push(root.val);
        dfs(root.right, nums);
    };
    const a = [];
    const b = [];
    dfs(root1, a);
    dfs(root2, b);
    const [m, n] = [a.length, b.length];
    const ans = [];
    let [i, j] = [0, 0];
    while (i < m && j < n) {
        if (a[i] < b[j]) {
            ans.push(a[i++]);
        }
        else {
            ans.push(b[j++]);
        }
    }
    while (i < m) {
        ans.push(a[i++]);
    }
    while (j < n) {
        ans.push(b[j++]);
    }
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1372:{pseudocode:{javascript:`FUNCTION longest zig zag(root)
    Set stack to a list containing a list containing root, 0 and 0
    Start best at 0 to track the best result found so far
    While stack is not empty:
        Unpack the next item taken off the top of stack into node, left, right, in order
        Set best to the maximum of best, left and right
        If node’s left:
            Put a list containing node’s left, right plus 1 and 0 on top of stack
        If node’s right:
            Put a list containing node’s right, 0 and left plus 1 on top of stack
    Return the best result found so far`,python:`FUNCTION longestZigZag(root)
    FUNCTION dfs(root, l, r)
        If root has no value:
            Return to the caller
        Use ans from the enclosing function
        Keep the largest of l and r as ans if it is larger than the current value
        Explore with dfs using root set to the left child of root, l set to r plus 1, and r set to 0
        Explore with dfs using root set to the right child of root, l set to 0, and r set to l plus 1

    Start ans at 0
    Explore with dfs using root, l set to 0, and r set to 0
    Return ans`},javascript:{language:"javascript",label:"JavaScript",code:`function longestZigZag(root) {
    const stack = [[root, 0, 0]];
    let best = 0;
    while (stack.length) {
      const [node, left, right] = stack.pop();
      best = Math.max(best, left, right);
      if (node.left) stack.push([node.left, right + 1, 0]);
      if (node.right) stack.push([node.right, 0, left + 1]);
    }
    return best;
  }`,sourceId:"doocs"},adaptedFrom:"Python 3"},1379:{pseudocode:{javascript:`FUNCTION get target copy(original, cloned, target)
    FUNCTION dfs(root1, root2)
        If the test for root1 fails:
            Return nothing
        If root1 equals target:
            Return root2
        Return the answer from exploring root1’s left and root2’s left if its test succeeds, otherwise the answer from exploring root1’s right and root2’s right
    Return the answer from exploring original and cloned`,python:`FUNCTION getTargetCopy(original, cloned, target)
    FUNCTION dfs(root1, root2)
        If root1 has no value:
            Return no value
        If root1 equals target:
            Return root2
        Return the result of exploring with dfs using root1 set to the left child of root1 and root2 set to the left child of root2 or the result of exploring with dfs using root1 set to the right child of root1 and root2 set to the right child of root2

    Return the result of exploring with dfs using root1 set to original and root2 set to cloned`},javascript:{language:"javascript",label:"JavaScript",code:`/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     val: number
 *     left: TreeNode | null
 *     right: TreeNode | null
 *     constructor(val?: number, left?: TreeNode | null, right?: TreeNode | null) {
 *         this.val = (val===undefined ? 0 : val)
 *         this.left = (left===undefined ? null : left)
 *         this.right = (right===undefined ? null : right)
 *     }
 * }
 */
function getTargetCopy(original, cloned, target) {
    const dfs = (root1, root2) => {
        if (!root1) {
            return null;
        }
        if (root1 === target) {
            return root2;
        }
        return dfs(root1.left, root2.left) || dfs(root1.right, root2.right);
    };
    return dfs(original, cloned);
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1650:{pseudocode:{javascript:`FUNCTION lowest common ancestor(p, q)
    Set vis to an empty set
    Set node to p
    While node exists, setting node to node’s parent after each pass:
        Add node to vis
    Set node to q
    Repeat, setting node to node’s parent after each pass:
        If vis contains node:
            Return node`,python:`FUNCTION lowestCommonAncestor(p, q)
    Start vis as an empty set
    Set node to p

    While node exists:
        Add node to vis
        Set node to node’s parent
    Set node to q

    While node is missing from vis:
        Set node to node’s parent
    Return node`},javascript:{language:"javascript",label:"JavaScript",code:`/**
 * Definition for a binary tree node.
 * class Node {
 *     val: number
 *     left: Node | null
 *     right: Node | null
 *     parent: Node | null
 *     constructor(val?: number, left?: Node | null, right?: Node | null, parent?: Node | null) {
 *         this.val = (val===undefined ? 0 : val)
 *         this.left = (left===undefined ? null : left)
 *         this.right = (right===undefined ? null : right)
 *         this.parent = (parent===undefined ? null : parent)
 *     }
 * }
 */
function lowestCommonAncestor(p, q) {
    const vis = new Set();
    for (let node = p; node; node = node.parent) {
        vis.add(node);
    }
    for (let node = q;; node = node.parent) {
        if (vis.has(node)) {
            return node;
        }
    }
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},2096:{pseudocode:{javascript:`FUNCTION get directions(root, start value, dest value)
    FUNCTION lca(node, p, q)
        If node equals nothing or a list containing p and q contains the value in node:
            Return node
        Set left to the result of lca with node’s left, p and q
        Set right to the result of lca with node’s right, p and q

        Return node if left and right, otherwise left if present, otherwise right

    FUNCTION dfs(node, x, path)
        If node equals nothing:
            Return false
        If the value in node equals x:
            Return true
        Extend path with “L”
        If exploring node’s left, x and path succeeds:
            Return true
        Set the last entry of path to “R”
        If exploring node’s right, x and path succeeds:
            Return true
        Remove the last item from path
        Return false

    Set node to the result of lca with root, start value and dest value
    Set path to start to an empty list
    Set path to dest to an empty list
    Explore the choices from node, start value and path to start
    Explore the choices from node, dest value and path to dest
    Return the sum of “U” repeated the length of path to start times and path to dest joined without a separator`,python:`FUNCTION getDirections(root, start value, dest value)
    FUNCTION lca(node, p, q)
        If node has no value or the value at node is in a tuple containing p and q:
            Return node
        Set left to the result of lca with node set to the left child of node, p, and q
        Set right to the result of lca with node set to the right child of node, p, and q
        If left and right:
            Return node
        Return left or right

    FUNCTION dfs(node, x, path)
        If node has no value:
            Return false
        If the value at node equals x:
            Return true
        Extend path with the choice "L"
        If the result of exploring with dfs using node set to the left child of node, x, and path:
            Return true
        Set the last item in path to "R"
        If the result of exploring with dfs using node set to the right child of node, x, and path:
            Return true
        Undo the last choice in path before trying another branch
        Return false

    Set node to the result of lca with node set to root, p set to start value, and q set to dest value
    Start path to start as an empty list
    Start path to dest as an empty list
    Explore with dfs using node, x set to start value, and path set to path to start
    Explore with dfs using node, x set to dest value, and path set to path to dest
    Return ("U" times the length of path to start) plus path to dest joined into text using empty text as the separator`}},2236:{pseudocode:{javascript:`FUNCTION check tree(root)
    Return whether the value in root equals (the value in root’s left plus the value in root’s right)`,python:`FUNCTION checkTree(root)
    Return the value at root equals the left child of root’s val plus the right child of root’s val`},javascript:{language:"javascript",label:"JavaScript",code:`/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     val: number
 *     left: TreeNode | null
 *     right: TreeNode | null
 *     constructor(val?: number, left?: TreeNode | null, right?: TreeNode | null) {
 *         this.val = (val===undefined ? 0 : val)
 *         this.left = (left===undefined ? null : left)
 *         this.right = (right===undefined ? null : right)
 *     }
 * }
 */
function checkTree(root) {
    return root.val === root.left.val + root.right.val;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},2265:{pseudocode:{javascript:`FUNCTION average of subtree(root)
    Set ans to 0
    FUNCTION dfs(root)
        If root is missing:
            Return a list containing 0 and 0
        Unpack the answer from exploring root’s left into ls, ln, in order
        Unpack the answer from exploring root’s right into rs, rn, in order
        Set s to (ls plus rs) plus the value in root
        Set n to (ln plus rn) plus 1
        If s divided by n rounded down equals the value in root:
            Increase ans by one
        Return a list containing s and n
    Explore the choices from root
    Return ans`,python:`FUNCTION averageOfSubtree(root)
    FUNCTION dfs(root)
        If root is missing:
            Return a tuple containing 0 and 0
        Unpack the result of exploring with dfs using root set to the left child of root into ls and ln, in order
        Unpack the result of exploring with dfs using root set to the right child of root into rs and rn, in order
        Set s to (ls plus rs) plus the value at root
        Set n to (ln plus rn) plus 1
        Use ans from the enclosing function
        Add s divided by n, rounded down equals the value at root converted to an integer to ans
        Return a tuple containing s and n

    Start ans at 0
    Explore with dfs using root
    Return ans`},javascript:{language:"javascript",label:"JavaScript",code:`/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     val: number
 *     left: TreeNode | null
 *     right: TreeNode | null
 *     constructor(val?: number, left?: TreeNode | null, right?: TreeNode | null) {
 *         this.val = (val===undefined ? 0 : val)
 *         this.left = (left===undefined ? null : left)
 *         this.right = (right===undefined ? null : right)
 *     }
 * }
 */
function averageOfSubtree(root) {
    let ans = 0;
    const dfs = (root) => {
        if (!root) {
            return [0, 0];
        }
        const [ls, ln] = dfs(root.left);
        const [rs, rn] = dfs(root.right);
        const s = ls + rs + root.val;
        const n = ln + rn + 1;
        if (Math.floor(s / n) === root.val) {
            ++ans;
        }
        return [s, n];
    };
    dfs(root);
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},2331:{pseudocode:{javascript:`FUNCTION evaluate tree(root)
    Set val set to val, left set to left and right set to right to root
    If left equals nothing:
        Return whether val equals 1
    If val equals 2:
        Return the result of evaluate tree with left if its test succeeds, otherwise the result of evaluate tree with right
    Return the result of evaluate tree with left if its test fails, otherwise the result of evaluate tree with right`,python:`FUNCTION evaluateTree(root)
    If the left child of root has no value:
        Return the result of calling bool with the value at root
    Set op to or if the value at root equals 2, otherwise and
    Return the result of calling op with the result of evaluateTree with root set to the left child of root and the result of evaluateTree with root set to the right child of root`},javascript:{language:"javascript",label:"JavaScript",code:`/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     val: number
 *     left: TreeNode | null
 *     right: TreeNode | null
 *     constructor(val?: number, left?: TreeNode | null, right?: TreeNode | null) {
 *         this.val = (val===undefined ? 0 : val)
 *         this.left = (left===undefined ? null : left)
 *         this.right = (right===undefined ? null : right)
 *     }
 * }
 */
function evaluateTree(root) {
    const { val, left, right } = root;
    if (left === null) {
        return val === 1;
    }
    if (val === 2) {
        return evaluateTree(left) || evaluateTree(right);
    }
    return evaluateTree(left) && evaluateTree(right);
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"}};export{t as default};
