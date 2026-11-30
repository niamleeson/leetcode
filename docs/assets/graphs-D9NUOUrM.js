const n={690:{pseudocode:{javascript:`FUNCTION GetImportance(employees, id)
    Set d to an empty dictionary
    For each e in employees:
        Store e under e’s id in d
    FUNCTION dfs(i)
        Set s to the value stored under i in d’s importance
        For each j in the value stored under i in d’s subordinates:
            Add the answer from exploring j to s
        Return s
    Return the answer from exploring id`,python:`FUNCTION getImportance(employees, id)
    FUNCTION dfs(i)
        Return d at i’s importance plus the sum of a sequence of the result of exploring with dfs using i set to j, for each j in d at i’s subordinates

    Build a new map for d:
        For each e in employees:
            Use e’s id as the key and record e for it
    Return the result of exploring with dfs using i set to id`}},1293:{pseudocode:{javascript:`FUNCTION shortest path(grid, k)
    Set m to the length of grid
    Set n to the length of the first entry of grid
    If k is at least ((m plus n) minus 3):
        Return (m plus n) minus 2
    Set q to a list containing a list containing 0, 0 and k
    Set vis to a list built from a record with length set to m using the rule returning a list built from a record with length set to n using the rule returning a list built from a record with length set to k plus 1 using the rule returning false
    Set the entry in vis at 0, 0 then k to true
    Set dirs to a list containing 0, 1, 0, negative 1 and 0
    Set ans to 0
    While q is not empty:
        Set next q to an empty list
        Increase ans by one
        For each i, j, k in q:
            For d from 0 up to but excluding 4:
                Assign simultaneously: x receives i plus the entry in dirs at d, y receives j plus the entry in dirs at (d plus 1)
                If x equals (m minus 1) and y equals (n minus 1):
                    Return ans
                Set v to the entry in grid at x then y when the object exists
                If v equals 0 and the test for the entry in vis at x, y then k fails:
                    Append a list containing x, y and k to next q
                    Set the entry in vis at x, y then k to true
                Otherwise if v equals 1 and k is greater than 0 and the test for the entry just before position k in the entry in vis at x then y fails:
                    Append a list containing x, y and k minus 1 to next q
                    Set the entry just before position k in the entry in vis at x then y to true
        Set q to next q
    Return negative 1`,python:`FUNCTION shortestPath(grid, k)
    Read the number of rows in grid as m and the width of the first row as n
    If k is at least (m plus n) minus 3:
        Return (m plus n) minus 2
    Set q to a double-ended queue containing the values in a list containing a tuple containing 0, 0, and k
    Set vis to a set containing a tuple containing 0, 0, and k
    Start ans at 0

    While q is not empty:
        Add 1 to ans

        Repeat the length of q times:
            Unpack the first item removed from q into i, j, and k, in order

            For each a and b in a list containing a list containing 0 and negative 1, a list containing 0 and 1, a list containing 1 and 0, and a list containing negative 1 and 0:
                Set x to i plus a and y to j plus b
                If 0 is at most x and x is less than m and 0 is at most y and y is less than n:
                    If x equals m minus 1 and y equals n minus 1:
                        Return ans
                    If the cell in grid at (x, y) equals 0 and a tuple containing x, y, and k is missing from vis:
                        Queue a tuple containing x, y, and k at the back of q
                        Add a tuple containing x, y, and k to vis
                    If the cell in grid at (x, y) equals 1 and k is greater than 0 and a tuple containing x, y, and k minus 1 is missing from vis:
                        Queue a tuple containing x, y, and k minus 1 at the back of q
                        Add a tuple containing x, y, and k minus 1 to vis
    Return negative 1`},javascript:{language:"javascript",label:"JavaScript",code:`function shortestPath(grid, k) {
    const m = grid.length;
    const n = grid[0].length;
    if (k >= m + n - 3) {
        return m + n - 2;
    }
    let q = [[0, 0, k]];
    const vis = Array.from({ length: m }, () => Array.from({ length: n }, () => Array.from({ length: k + 1 }, () => false)));
    vis[0][0][k] = true;
    const dirs = [0, 1, 0, -1, 0];
    let ans = 0;
    while (q.length) {
        const nextQ = [];
        ++ans;
        for (const [i, j, k] of q) {
            for (let d = 0; d < 4; ++d) {
                const [x, y] = [i + dirs[d], j + dirs[d + 1]];
                if (x === m - 1 && y === n - 1) {
                    return ans;
                }
                const v = grid[x]?.[y];
                if (v === 0 && !vis[x][y][k]) {
                    nextQ.push([x, y, k]);
                    vis[x][y][k] = true;
                }
                else if (v === 1 && k > 0 && !vis[x][y][k - 1]) {
                    nextQ.push([x, y, k - 1]);
                    vis[x][y][k - 1] = true;
                }
            }
        }
        q = nextQ;
    }
    return -1;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1306:{pseudocode:{javascript:`FUNCTION can reach(arr, start)
    Set q to a list containing start
    For each i in q:
        If the entry in arr at i equals 0:
            Return true
        If the entry in arr at i equals negative 1 or the entry in arr at i equals no value:
            Move to the next iteration
        Add i plus the entry in arr at i and i minus the entry in arr at i at the back of q to process later
        Set the entry in arr at i to negative 1
    Return false`,python:`FUNCTION canReach(arr, start)
    Set q to a double-ended queue containing the values in a list containing start

    While q is not empty:
        Take the next item from the front of q as i
        If arr at i equals 0:
            Return true
        Set x to arr at i
        Set arr at i to negative 1

        For each j in a tuple containing i plus x and i minus x:
            If 0 is at most j and j is less than the length of arr and arr at j is at least 0:
                Queue j at the back of q
    Return false`},javascript:{language:"javascript",label:"JavaScript",code:`function canReach(arr, start) {
    const q = [start];
    for (const i of q) {
        if (arr[i] === 0) {
            return true;
        }
        if (arr[i] === -1 || arr[i] === undefined) {
            continue;
        }
        q.push(i + arr[i], i - arr[i]);
        arr[i] = -1;
    }
    return false;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1376:{pseudocode:{javascript:`FUNCTION num of minutes(n, head id, manager, inform time)
    Set g to a list with an empty list for each entry of a list with n slots filled with 0
    For i from 0 up to but excluding n:
        If the entry in manager at i differs from negative 1:
            Append i to the entry in g at (the entry in manager at i)
    FUNCTION dfs(i)
        Set ans to 0
        For each j in the entry in g at i:
            Update ans only if the sum of the answer from exploring j and the entry in inform time at i is larger
        Return ans
    Return the answer from exploring head id`,python:`FUNCTION numOfMinutes(n, headid, manager, inform time)
    FUNCTION dfs(i)
        Start ans at 0

        For each j in g at i:
            Keep the result of exploring with dfs using i set to j plus inform time at i as ans if it is larger than the current value
        Return ans

    Set g to a map that initializes each missing key to an empty list

    For each x in manager, counting i from 0:
        Append i to the value recorded for x in g
    Return the result of exploring with dfs using i set to headid`},javascript:{language:"javascript",label:"JavaScript",code:`function numOfMinutes(n, headID, manager, informTime) {
    const g = new Array(n).fill(0).map(() => []);
    for (let i = 0; i < n; ++i) {
        if (manager[i] !== -1) {
            g[manager[i]].push(i);
        }
    }
    const dfs = (i) => {
        let ans = 0;
        for (const j of g[i]) {
            ans = Math.max(ans, dfs(j) + informTime[i]);
        }
        return ans;
    };
    return dfs(headID);
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},2115:{pseudocode:{javascript:`FUNCTION find all recipes(recipes, ingredients, supplies)
    Set waiting to an empty dictionary
    Set remaining to an empty dictionary
    Scan recipes from first to last, using i as the index:
        Store the length of the entry in ingredients at i under the entry in recipes at i in remaining
        For each item in the entry in ingredients at i:
            If waiting does not contain item:
                Store an empty list under item in waiting
            Append the entry in recipes at i to the value stored under item in waiting
    Set ready to a list containing all entries of supplies
    Set cooked to an empty list
    Scan ready from first to last, using i as the index:
        For each recipe in the value stored under the entry in ready at i in waiting if its test succeeds, otherwise an empty list:
            Set left to the difference between the value stored under recipe in remaining and 1
            Store left under recipe in remaining
            If left equals 0:
                Append recipe to ready
                Append recipe to cooked
    Return cooked`,python:`FUNCTION findAllRecipes(recipes, ingredients, supplies)
    Set g to a map that initializes each missing key to an empty list
    Set indeg to a map that initializes each missing key to zero

    For each a and b in the corresponding entries of recipes and ingredients in parallel:
        For each v in b:
            Append a to the value recorded for v in g
        Add the length of b to the value recorded for a in indeg
    Set q to supplies
    Collect the answers in an initially empty list called ans

    For each i in q:
        For each j in the value recorded for i in g:
            Subtract 1 from the value recorded for j in indeg
            If the value recorded for j in indeg equals 0:
                Append j to ans
                Queue j at the back of q
    Return ans`},javascript:{language:"javascript",label:"JavaScript",code:`function findAllRecipes(recipes, ingredients, supplies) {
    const waiting = new Map(), remaining = new Map();
    for (let i = 0; i < recipes.length; i++) {
      remaining.set(recipes[i], ingredients[i].length);
      for (const item of ingredients[i]) {
        if (!waiting.has(item)) waiting.set(item, []);
        waiting.get(item).push(recipes[i]);
      }
    }
    const ready = [...supplies], cooked = [];
    for (let i = 0; i < ready.length; i++) {
      for (const recipe of waiting.get(ready[i]) || []) {
        const left = remaining.get(recipe) - 1;
        remaining.set(recipe, left);
        if (left === 0) {
          ready.push(recipe);
          cooked.push(recipe);
        }
      }
    }
    return cooked;
  }`,sourceId:"doocs"},adaptedFrom:"Python 3"},2685:{pseudocode:{javascript:`FUNCTION count complete components(n, edges)
    Set graph to a list built from a record with length set to n using the rule returning an empty list
    For each a, b in edges:
        Append b to the entry in graph at a
        Append a to the entry in graph at b
    Start seen empty to track which entries have appeared so far
    Set complete to 0
    For start from 0 up to but excluding n:
        If start is already marked in seen:
            Move to the next iteration
        Set stack to a list containing start
        Mark start as seen
        Set nodes to 0
        Set degree sum to 0
        While stack is not empty:
            Remove the next item from the top of stack and call it v
            Increase nodes by one
            Add the length of the entry in graph at v to degree sum
            For each next in the entry in graph at v:
                If next has yet to be marked in seen:
                    Mark next as seen
                    Put next on top of stack
        If degree sum equals (nodes times (nodes minus 1)):
            Increase complete by one
    Return complete`,python:`FUNCTION countCompleteComponents(n, edges)
    FUNCTION dfs(i)
        Set vis at i to true
        Set x to 1 and y to the length of g at i

        For each j in g at i:
            If not (vis at j):
                Unpack the result of exploring with dfs using i set to j into a and b, in order
                Add a to x
                Add b to y
        Return a tuple containing x and y

    Set g to a map that initializes each missing key to an empty list

    For each a and b in edges:
        Append b to the value recorded for a in g
        Append a to the value recorded for b in g
    Prepare vis with n slots, each initially holding false
    Start ans at 0

    For i from 0 up to but excluding n:
        If not (vis at i):
            Unpack the result of exploring with dfs using i into a and b, in order
            Add a times (a minus 1) equals b to ans
    Return ans`},javascript:{language:"javascript",label:"JavaScript",code:`function countCompleteComponents(n, edges) {
    const graph = Array.from({ length: n }, () => []);
    for (const [a, b] of edges) {
      graph[a].push(b);
      graph[b].push(a);
    }
    const seen = new Set();
    let complete = 0;
    for (let start = 0; start < n; start++) {
      if (seen.has(start)) continue;
      const stack = [start];
      seen.add(start);
      let nodes = 0, degreeSum = 0;
      while (stack.length) {
        const v = stack.pop();
        nodes++;
        degreeSum += graph[v].length;
        for (const next of graph[v]) {
          if (!seen.has(next)) {
            seen.add(next);
            stack.push(next);
          }
        }
      }
      if (degreeSum === nodes * (nodes - 1)) complete++;
    }
    return complete;
  }`,sourceId:"doocs"},adaptedFrom:"Python 3"}};export{n as default};
