const e=`Solve the bookstore voucher again when the voucher can have money left over. Predict one input whose answer changes, adapt your solution, and check your prediction.

Each book is [positive integer price, nonnegative page count]. Return indices in original order. Money may remain. Skip a later book on a tie.

**Examples**

\`\`\`text
books = [[2, 5], [4, 6]]
limit = 3
Output = [0]
\`\`\`

\`\`\`text
books = [[2, 3], [3, 5], [5, 7]]
limit = 5
Output = [0, 1]
\`\`\`

\`\`\`text
books = []
limit = 3
Output = []
\`\`\``,n=[{title:"A changed rule",intuition:"Changing the voucher to an upper limit makes the empty selection valid at every initial budget. The same take-or-skip recurrence and reconstruction continue to work.",approach:"Allow any affordable spending total when choosing the winning selection.",hints:["Revisit the empty selection at an allowance of one dollar."],code:`function solve(books, limit) {
    const best = Array.from({length: books.length + 1}, () => Array(limit + 1).fill(0));
    best[0][0] = 0;
    for (let i = 0; i < books.length; i++) {
        const [price, pages] = books[i];
        for (let c = 0; c <= limit; c++) {
            best[i + 1][c] = best[i][c];
            if (price <= c) {
                const take = pages + best[i][c - price];
                best[i + 1][c] = Math.max(best[i + 1][c], take);
            }
        }
    }
    const picked = [];
    let c = limit;
    for (let i = books.length; i > 0; i--) {
        if (best[i][c] > best[i - 1][c]) {
            picked.push(i - 1);
            c -= books[i - 1][0];
        }
    }
    return picked.reverse();
}`,pythonCode:`def solve(books, limit):
    best = [[0] * (limit + 1) for _ in range(len(books) + 1)]
    best[0][0] = 0
    for i, (price, pages) in enumerate(books):
        for c in range(limit + 1):
            best[i + 1][c] = best[i][c]
            if price <= c:
                take = pages + best[i][c - price]
                best[i + 1][c] = max(best[i + 1][c], take)
    picked = []
    c = limit
    for i in range(len(books), 0, -1):
        if best[i][c] > best[i - 1][c]:
            picked.append(i - 1)
            c -= books[i - 1][0]
    return picked[::-1]`,englishPseudocode:{javascript:`FUNCTION a changed rule
    With no books, zero pages fits within every allowance, since money can be left unspent
    For each book:
        For each budget or spending total:
            Keep the previous row’s value for skipping
            If the price fits, compare taking its pages plus the previous row’s answer for the remaining money
            Store the higher score
    Walk through the books in reverse:
        If skipping would make the saved score worse, record this book and deduct its price
    Return the chosen indices in their original order`,python:`FUNCTION a changed rule
    With no books, zero pages fits within every allowance, since money can be left unspent
    For each book:
        For each budget or spending total:
            Keep the previous row’s value for skipping
            If the price fits, compare taking its pages plus the previous row’s answer for the remaining money
            Store the higher score
    Walk through the books in reverse:
        If skipping would make the saved score worse, record this book and deduct its price
    Return the chosen indices in their original order`},walkthrough:`Books [[2,5],[4,6]], budget 3.
Spending exactly 3 would be impossible.
Now the empty first row earns zero at every allowance.
Book 0 produces [0,0,5,5] across budgets 0 through 3.
Book 1 is too expensive and copies that row.
At budget 3 skip book 1, take book 0 and leave 1 unused.
Return [0].`,pythonWalkthrough:`Books [[2,5],[4,6]], budget 3.
Spending exactly 3 would be impossible.
Now the empty first row earns zero at every allowance.
Book 0 produces [0,0,5,5] across budgets 0 through 3.
Book 1 is too expensive and copies that row.
At budget 3 skip book 1, take book 0 and leave 1 unused.
Return [0].`,explanation:"A purchase plan previously rejected for leaving money over can now become optimal.",timeComplexity:"O(N × (B + 1))",spaceComplexity:"O((N + 1) × (B + 1))",variables:{N:"number of available books",B:"voucher value in whole dollars"},example:`books = [[2, 5], [4, 6]]
limit = 3
Output = [0]`}],o=[{args:[[[2,5],[4,6]],3],want:[0]},{args:[[[2,3],[3,5],[5,7]],5],want:[0,1]},{args:[[],3],want:[]}],t={descriptionMarkdown:e,solutions:n,cases:o};export{o as cases,t as default,e as descriptionMarkdown,n as solutions};
