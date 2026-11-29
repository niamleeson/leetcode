const e=`Each book has a positive price and may be chosen once. Use the voucher exactly and return a selection with the most pages. Report when exact spending is impossible.

Each book is [positive integer price, nonnegative page count]. Return zero-based book indices in ascending order. Skip a later book on a tie. Return null or None for an impossible exact spend.

**Examples**

\`\`\`text
books = [[2, 3], [3, 5], [5, 7]]
limit = 5
Output = [0, 1]
\`\`\`

\`\`\`text
books = [[2, 5], [4, 6]]
limit = 3
Output = null
\`\`\`

\`\`\`text
books = []
limit = 0
Output = []
\`\`\``,n=[{title:"Bookstore voucher",intuition:"The first row distinguishes a valid empty selection at cost zero from an impossible positive spend. Every take reads the preceding book row, so each book is available once.",approach:"Keep exact-spending answers and recover the selected books from the winning decisions.",hints:["What does an empty selection mean for an exact positive cost?"],code:`function solve(books, limit) {
    const best = Array.from({length: books.length + 1}, () => Array(limit + 1).fill(-Infinity));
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
    if (best[books.length][limit] === -Infinity) return null;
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
    best = [[float('-inf')] * (limit + 1) for _ in range(len(books) + 1)]
    best[0][0] = 0
    for i, (price, pages) in enumerate(books):
        for c in range(limit + 1):
            best[i + 1][c] = best[i][c]
            if price <= c:
                take = pages + best[i][c - price]
                best[i + 1][c] = max(best[i + 1][c], take)
    if best[-1][limit] == float('-inf'):
        return None
    picked = []
    c = limit
    for i in range(len(books), 0, -1):
        if best[i][c] > best[i - 1][c]:
            picked.append(i - 1)
            c -= books[i - 1][0]
    return picked[::-1]`,englishPseudocode:{javascript:`FUNCTION bookstore voucher
    With no books, only spending zero is possible; mark positive exact spends unreachable
    For each book:
        For each budget or spending total:
            Keep the previous row’s value for skipping
            If the price fits, compare taking its pages plus the previous row’s answer for the remaining money
            Store the higher score
    If the exact target is unreachable, return no selection
    Walk through the books in reverse:
        If skipping would make the saved score worse, record this book and deduct its price
    Return the chosen indices in their original order`,python:`FUNCTION bookstore voucher
    With no books, only spending zero is possible; mark positive exact spends unreachable
    For each book:
        For each budget or spending total:
            Keep the previous row’s value for skipping
            If the price fits, compare taking its pages plus the previous row’s answer for the remaining money
            Store the higher score
    If the exact target is unreachable, return no selection
    Walk through the books in reverse:
        If skipping would make the saved score worse, record this book and deduct its price
    Return the chosen indices in their original order`},walkthrough:`Books [price,pages] are [[2,3],[3,5],[5,7]], voucher 5.
Initially only spend 0 has score 0.
After book 0, spend 2 earns 3.
Book 1 adds spend 3 for 5 pages and spend 5 for 8.
Book 2 alone earns 7 at spend 5; keep 8.
Reconstruct: skip book 2, take book 1 and reduce 5 to 2, then take book 0.
Return indices [0,1].`,pythonWalkthrough:`Books [price,pages] are [[2,3],[3,5],[5,7]], voucher 5.
Initially only spend 0 has score 0.
After book 0, spend 2 earns 3.
Book 1 adds spend 3 for 5 pages and spend 5 for 8.
Book 2 alone earns 7 at spend 5; keep 8.
Reconstruct: skip book 2, take book 1 and reduce 5 to 2, then take book 0.
Return indices [0,1].`,explanation:"An unreachable remainder cannot support a purchase even if its numeric budget is nonnegative.",timeComplexity:"O(N × (B + 1))",spaceComplexity:"O((N + 1) × (B + 1))",variables:{N:"number of available books",B:"voucher value in whole dollars"},example:`books = [[2, 3], [3, 5], [5, 7]]
limit = 5
Output = [0, 1]`}],o=[{args:[[[2,3],[3,5],[5,7]],5],want:[0,1]},{args:[[[2,5],[4,6]],3],want:null},{args:[[],0],want:[]}],i={descriptionMarkdown:e,solutions:n,cases:o};export{o as cases,i as default,e as descriptionMarkdown,n as solutions};
