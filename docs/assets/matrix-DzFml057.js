const n={419:{pseudocode:{javascript:`FUNCTION count battleships(board)
    Set m to the length of board
    Set n to the length of the first entry of board
    Set ans to 0
    For i from 0 up to but excluding m:
        For j from 0 up to but excluding n:
            If the cell at row i, column j in board equals “.”:
                Move to the next iteration
            If i and the cell directly above row i, column j in board equals “X”:
                Move to the next iteration
            If j and the cell directly to the left of row i, column j in board equals “X”:
                Move to the next iteration
            Increase ans by one
    Return ans`,python:`FUNCTION countBattleships(board)
    Read the number of rows in board as m and the width of the first row as n
    Start ans at 0

    For i from 0 up to but excluding m:
        For j from 0 up to but excluding n:
            If the cell in board at (i, j) equals ".":
                Continue with the next iteration
            If i is greater than 0 and the cell above (i, j) in board equals "X":
                Continue with the next iteration
            If j is greater than 0 and the cell to the left of (i, j) in board equals "X":
                Continue with the next iteration
            Add 1 to ans
    Return ans`},javascript:{language:"javascript",label:"JavaScript",code:`function countBattleships(board) {
    const m = board.length;
    const n = board[0].length;
    let ans = 0;
    for (let i = 0; i < m; ++i) {
        for (let j = 0; j < n; ++j) {
            if (board[i][j] === '.') {
                continue;
            }
            if (i && board[i - 1][j] === 'X') {
                continue;
            }
            if (j && board[i][j - 1] === 'X') {
                continue;
            }
            ++ans;
        }
    }
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},799:{pseudocode:{javascript:`FUNCTION champagne tower(poured, query row, query glass)
    Set f to a list built from a record with length set to 101 using the rule returning a list with 101 slots filled with 0
    Set the first entry of the first entry of f to poured
    For i from 0 up through query row:
        For j from 0 up through i:
            If the cell at row i, column j in f is greater than 1:
                Set half to (the difference between the cell at row i, column j in f and 1) divided by 2
                Set the cell at row i, column j in f to 1
                Add half to the cell directly below row i, column j in f
                Add half to the cell diagonally below and to the right of row i, column j in f
    Return the entry in f at query row then query glass`,python:`FUNCTION champagneTower(poured, query row, query glass)
    Prepare f with 101 independent rows and 101 columns, filling every entry with 0
    Set the entry for (0, 0) in f to poured

    For i from 0 through query row:
        For j from 0 through i:
            If the entry for (i, j) in f is greater than 1:
                Set half to (the entry for (i, j) in f minus 1) divided by 2
                Set the entry for (i, j) in f to 1
                Add half to the entry for (i plus 1, j) in f
                Add half to the entry for (i plus 1, j plus 1) in f
    Return the entry for (query row, query glass) in f`},javascript:{language:"javascript",label:"JavaScript",code:`function champagneTower(poured, query_row, query_glass) {
    const f = Array.from({ length: 101 }, () => Array(101).fill(0));
    f[0][0] = poured;
    for (let i = 0; i <= query_row; ++i) {
        for (let j = 0; j <= i; ++j) {
            if (f[i][j] > 1) {
                const half = (f[i][j] - 1) / 2.0;
                f[i][j] = 1;
                f[i + 1][j] += half;
                f[i + 1][j + 1] += half;
            }
        }
    }
    return f[query_row][query_glass];
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1260:{pseudocode:{javascript:`FUNCTION shift grid(grid, k)
    Assign simultaneously: m receives the length of grid, n receives the length of the first entry of grid
    Set ans to a list built from a record with length set to m using the rule returning a list built from a record with length set to n using the rule returning 0
    For i from 0 up to but excluding m:
        For j from 0 up to but excluding n:
            Set idx to the remainder of (((i times n) plus j) plus k) divided by (m times n)
            Assign simultaneously: x receives idx divided by n rounded down, y receives the remainder of idx divided by n
            Set the entry in ans at x then y to the cell at row i, column j in grid
    Return ans`,python:`FUNCTION shiftGrid(grid, k)
    Read the number of rows in grid as m and the width of the first row as n
    Prepare ans with m independent rows and n columns, filling every entry with 0

    For each row in grid, counting i from 0:
        For each v in row, counting j from 0:
            Unpack the quotient rounded down and the remainder when dividing the remainder when (((i times n) plus j) plus k) is divided by (m times n) by n into x and y, in order
            Set the entry for (x, y) in ans to v
    Return ans`},javascript:{language:"javascript",label:"JavaScript",code:`function shiftGrid(grid, k) {
    const [m, n] = [grid.length, grid[0].length];
    const ans = Array.from({ length: m }, () => Array.from({ length: n }, () => 0));
    for (let i = 0; i < m; ++i) {
        for (let j = 0; j < n; ++j) {
            const idx = (i * n + j + k) % (m * n);
            const [x, y] = [Math.floor(idx / n), idx % n];
            ans[x][y] = grid[i][j];
        }
    }
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1267:{pseudocode:{javascript:`FUNCTION count servers(grid)
    Set m to the length of grid
    Set n to the length of the first entry of grid
    Set row to a list with m slots filled with 0
    Set col to a list with n slots filled with 0
    For i from 0 up to but excluding m:
        For j from 0 up to but excluding n:
            Add the cell at row i, column j in grid to the entry in row at i
            Add the cell at row i, column j in grid to the entry in col at j
    Set ans to 0
    For i from 0 up to but excluding m:
        For j from 0 up to but excluding n:
            If the cell at row i, column j in grid equals 1 and (the entry in row at i is greater than 1 or the entry in col at j is greater than 1):
                Increase ans by one
    Return ans`,python:`FUNCTION countServers(grid)
    Read the number of rows in grid as m and the width of the first row as n
    Prepare row with m slots, each initially holding 0
    Prepare col with n slots, each initially holding 0

    For i from 0 up to but excluding m:
        For j from 0 up to but excluding n:
            Add the cell in grid at (i, j) to row at i
            Add the cell in grid at (i, j) to col at j
    Return the sum of a sequence of the cell in grid at (i, j) and (row at i is greater than 1 or col at j is greater than 1), for i from 0 up to but excluding m, for j from 0 up to but excluding n`},javascript:{language:"javascript",label:"JavaScript",code:`function countServers(grid) {
    const m = grid.length;
    const n = grid[0].length;
    const row = new Array(m).fill(0);
    const col = new Array(n).fill(0);
    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            row[i] += grid[i][j];
            col[j] += grid[i][j];
        }
    }
    let ans = 0;
    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            if (grid[i][j] === 1 && (row[i] > 1 || col[j] > 1)) {
                ans++;
            }
        }
    }
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1380:{pseudocode:{javascript:`FUNCTION lucky numbers(matrix)
    Set m to the length of matrix
    Set n to the length of the first entry of matrix
    Set rows to a list with m slots filled with 1 shifted left by 30
    Set cols to a list with n slots filled with 0
    For i from 0 up to but excluding m:
        For j from 0 up to but excluding n:
            Update the entry in rows at i only if the cell at row i, column j in matrix is smaller
            Update the entry in cols at j only if the cell at row i, column j in matrix is larger
    Start ans with no collected answers
    For i from 0 up to but excluding m:
        For j from 0 up to but excluding n:
            If the entry in rows at i equals the entry in cols at j:
                Include the entry in rows at i in ans
    Return ans`,python:`FUNCTION luckyNumbers(matrix)
    Build a new set for rows:
        For each row in matrix:
            Include the smallest value in row once among the distinct results
    Build a new set for cols:
        For each col in the corresponding entries of each value from matrix in parallel:
            Include the largest value in col once among the distinct results
    Return a list of the values in rows bitwise AND cols`}},1463:{pseudocode:{javascript:`FUNCTION cherry pickup(grid)
    Set m to the length of grid
    Set n to the length of the first entry of grid
    Set f to a list built from a record with length set to m using the rule returning a list built from a record with length set to n using the rule returning a list built from a record with length set to n using the rule returning negative 1
    Set the entry in f at 0, 0 then (n minus 1) to the sum of the first entry of the first entry of grid and the entry in grid at 0 then (n minus 1)
    For i from 1 up to but excluding m:
        For j1 from 0 up to but excluding n:
            For j2 from 0 up to but excluding n:
                Set x to the sum of the entry in grid at i then j1 and (0 if j1 equals j2, otherwise the entry in grid at i then j2)
                For y1 from j1 minus 1 up through j1 plus 1:
                    For y2 from j2 minus 1 up through j2 plus 1:
                        If y1 is at least 0 and y1 is less than n and y2 is at least 0 and y2 is less than n and the entry in f at (i minus 1), y1 then y2 differs from negative 1:
                            Update the entry in f at i, j1 then j2 only if the sum of the entry in f at (i minus 1), y1 then y2 and x is larger
    Return the maximum of all entries of the entry in f at (m minus 1) flattened by one level`,python:`FUNCTION cherryPickup(grid)
    Read the number of rows in grid as m and the width of the first row as n
    Build a new list for f:
        Repeat m times:
            Append a list of a list containing negative 1, repeated n times, repeat n times to the new list
    Set the entry for (0, n minus 1) in the first entry in f to the cell in grid at (0, 0) plus the cell in grid at (0, n minus 1)

    For i from 1 up to but excluding m:
        For j1 from 0 up to but excluding n:
            For j2 from 0 up to but excluding n:
                Set x to the cell in grid at (i, j1) plus (0 if j1 equals j2, otherwise the cell in grid at (i, j2))

                For y1 from j1 minus 1 up to but excluding j1 plus 2:
                    For y2 from j2 minus 1 up to but excluding j2 plus 2:
                        If 0 is at most y1 and y1 is less than n and 0 is at most y2 and y2 is less than n and the entry for (y1, y2) in the entry before position i in f differs from negative 1:
                            Keep the entry for (y1, y2) in the entry before position i in f plus x as the entry for (j1, j2) in f at i if it is larger than the current value
    Return the largest value in a sequence of the entry for (j1, j2) in the last item in f, for each j1 and j2 in the result of calling product with the integers from 0 up to but excluding n and the integers from 0 up to but excluding n`},javascript:{language:"javascript",label:"JavaScript",code:`function cherryPickup(grid) {
    const m = grid.length;
    const n = grid[0].length;
    const f = Array.from({ length: m }, () => Array.from({ length: n }, () => Array.from({ length: n }, () => -1)));
    f[0][0][n - 1] = grid[0][0] + grid[0][n - 1];
    for (let i = 1; i < m; ++i) {
        for (let j1 = 0; j1 < n; ++j1) {
            for (let j2 = 0; j2 < n; ++j2) {
                const x = grid[i][j1] + (j1 === j2 ? 0 : grid[i][j2]);
                for (let y1 = j1 - 1; y1 <= j1 + 1; ++y1) {
                    for (let y2 = j2 - 1; y2 <= j2 + 1; ++y2) {
                        if (y1 >= 0 && y1 < n && y2 >= 0 && y2 < n && f[i - 1][y1][y2] !== -1) {
                            f[i][j1][j2] = Math.max(f[i][j1][j2], f[i - 1][y1][y2] + x);
                        }
                    }
                }
            }
        }
    }
    return Math.max(...f[m - 1].flat());
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1572:{pseudocode:{javascript:`FUNCTION diagonal sum(mat)
    Set ans to 0
    Set n to the length of mat
    For i from 0 up to but excluding n:
        Set j to (n minus i) minus 1
        Add the sum of the entry in mat at i then i and (0 if i equals j, otherwise the cell at row i, column j in mat) to ans
    Return ans`,python:`FUNCTION diagonalSum(mat)
    Start ans at 0
    Use n for the number of entries in mat

    For each row in mat, counting i from 0:
        Set j to (n minus i) minus 1
        Add row at i plus (0 if j equals i, otherwise row at j) to ans
    Return ans`},javascript:{language:"javascript",label:"JavaScript",code:`function diagonalSum(mat) {
    let ans = 0;
    const n = mat.length;
    for (let i = 0; i < n; ++i) {
        const j = n - i - 1;
        ans += mat[i][i] + (i === j ? 0 : mat[i][j]);
    }
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1582:{pseudocode:{javascript:`FUNCTION num special(mat)
    Set m to the length of mat
    Set n to the length of the first entry of mat
    Set rows to a list with m slots filled with 0
    Set cols to a list with n slots filled with 0
    For i from 0 up to but excluding m:
        For j from 0 up to but excluding n:
            Add the cell at row i, column j in mat to the entry in rows at i
            Add the cell at row i, column j in mat to the entry in cols at j
    Set ans to 0
    For i from 0 up to but excluding m:
        For j from 0 up to but excluding n:
            If the cell at row i, column j in mat equals 1 and the entry in rows at i equals 1 and the entry in cols at j equals 1:
                Increase ans by one
    Return ans`,python:`FUNCTION numSpecial(mat)
    Prepare rows with the length of mat slots, each initially holding 0
    Prepare cols with the length of the first entry in mat slots, each initially holding 0

    For each row in mat, counting i from 0:
        For each x in row, counting j from 0:
            Add x to rows at i
            Add x to cols at j
    Start ans at 0

    For each row in mat, counting i from 0:
        For each x in row, counting j from 0:
            Add x equals 1 and rows at i equals 1 and cols at j equals 1 to ans
    Return ans`},javascript:{language:"javascript",label:"JavaScript",code:`function numSpecial(mat) {
    const m = mat.length;
    const n = mat[0].length;
    const rows = Array(m).fill(0);
    const cols = Array(n).fill(0);
    for (let i = 0; i < m; ++i) {
        for (let j = 0; j < n; ++j) {
            rows[i] += mat[i][j];
            cols[j] += mat[i][j];
        }
    }
    let ans = 0;
    for (let i = 0; i < m; ++i) {
        for (let j = 0; j < n; ++j) {
            if (mat[i][j] === 1 && rows[i] === 1 && cols[j] === 1) {
                ++ans;
            }
        }
    }
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1672:{pseudocode:{javascript:`FUNCTION maximum wealth(accounts)
    Return the result of combining entries of accounts using the rule taking r and v and returning the greater of r and the result of combining entries of v using the rule taking r and v and returning r plus v, starting with its first entry, starting with 0`,python:`FUNCTION maximumWealth(accounts)
    Return the largest value in a sequence of the sum of v, for each v in accounts`},javascript:{language:"javascript",label:"JavaScript",code:`function maximumWealth(accounts) {
    return accounts.reduce((r, v) => Math.max(r, v.reduce((r, v) => r + v)), 0);
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1861:{pseudocode:{javascript:`FUNCTION rotate the box(box grid)
    Set m to the length of box grid
    Set n to the length of the first entry of box grid
    Set ans to a list built from a record with length set to n using the rule returning a list with m slots
    For i from 0 up to but excluding m:
        For j from 0 up to but excluding n:
            Set the entry in ans at j then ((m minus i) minus 1) to the cell at row i, column j in box grid
    For j from 0 up to but excluding m:
        Start q with no entries waiting to be processed
        For i from n minus 1 down through 0:
            If the cell at row i, column j in ans equals “*”:
                Set the length of q to 0
            Otherwise if the cell at row i, column j in ans equals “.”:
                Add i at the back of q to process later
            Otherwise if q is not empty:
                Remove the next item from the front of q and call it t
                Set the entry in ans at t then j to “#”
                Set the cell at row i, column j in ans to “.”
                Add i at the back of q to process later
    Return ans`,python:`FUNCTION rotateTheBox(box grid)
    Read the number of rows in box grid as m and the width of the first row as n
    Prepare ans with n independent rows and m columns, filling every entry with no value

    For i from 0 up to but excluding m:
        For j from 0 up to but excluding n:
            Set the entry for (j, (m minus i) minus 1) in ans to the entry for (i, j) in box grid

    For j from 0 up to but excluding m:
        Start q as an empty double-ended queue

        For i from n minus 1 down through 0:
            If the entry for (i, j) in ans equals "*":
                Clear all entries from q
            Otherwise, if the entry for (i, j) in ans equals ".":
                Queue i at the back of q
            Otherwise, if q is not empty:
                Set the entry for (the first item removed from q, j) in ans to "#"
                Set the entry for (i, j) in ans to "."
                Queue i at the back of q
    Return ans`},javascript:{language:"javascript",label:"JavaScript",code:`function rotateTheBox(boxGrid) {
    const m = boxGrid.length;
    const n = boxGrid[0].length;
    const ans = Array.from({ length: n }, () => Array(m));
    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            ans[j][m - i - 1] = boxGrid[i][j];
        }
    }
    for (let j = 0; j < m; j++) {
        const q = [];
        for (let i = n - 1; i >= 0; i--) {
            if (ans[i][j] === '*') {
                q.length = 0;
            }
            else if (ans[i][j] === '.') {
                q.push(i);
            }
            else if (q.length > 0) {
                const t = q.shift();
                ans[t][j] = '#';
                ans[i][j] = '.';
                q.push(i);
            }
        }
    }
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},2022:{pseudocode:{javascript:`FUNCTION construct2 darray(original, m, n)
    If (m times n) differs from the length of original:
        Return an empty list
    Start ans with no collected answers
    Set i to 0
    While i is less than (m times n), setting i to i plus n after each pass:
        Include the portion of original from i up to but excluding i plus n in ans
    Return ans`,python:`FUNCTION construct2DArray(original, m, n)
    If m times n differs from the length of original:
        Return an empty list
    Build a new list for the answer:
        For i from 0 toward m times n (exclusive), stepping by n:
            Append the portion of original starting at i stopping before i plus n to the new list
    Return the completed list`}}};export{n as default};
