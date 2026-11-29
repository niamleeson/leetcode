const e="There are n labeled seats and n arriving passengers. The first passenger chooses any free seat uniformly. Each later passenger takes their own seat if free, otherwise chooses a free seat uniformly. Return the chance the last passenger gets their own seat, for n from 1 through 100.\n\n**Examples**\n\n```text\nn = 3\nOutput = 0.5\n```\n\n```text\nn = 1\nOutput = 1\n```",s=[{title:"Ignore neutral seats until a special seat is chosen",intuition:"Once someone is displaced, choosing an ordinary future seat simply passes the random choice to that seat’s owner. The chain ends when the first or last passenger’s seat is chosen.",hints:["Before either special seat is taken, can a random choice favor the first seat over the last one?"],approach:"Handle one passenger separately, then use symmetry between the two terminal seats.",code:`function solve(n) {
    return n === 1 ? 1 : 0.5;
}`,pythonCode:`def solve(n):
    return 1 if n == 1 else 0.5`,walkthrough:`For three passengers, choosing seat 1 immediately lets passenger 3 keep seat 3. Choosing seat 3 immediately prevents it.
Choosing seat 2 sends passenger 2 to choose evenly between seats 1 and 3.
Success has probability 1/3 + (1/3 × 1/2) = 1/2.`,pythonWalkthrough:`For three passengers, choosing seat 1 immediately lets passenger 3 keep seat 3. Choosing seat 3 immediately prevents it.
Choosing seat 2 sends passenger 2 to choose evenly between seats 1 and 3.
Success has probability 1/3 + (1/3 × 1/2) = 1/2.`,explanation:"The same two special seats are present at every neutral step, and every next free seat is equally likely. Either special seat therefore has the same chance to be chosen first.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},englishPseudocode:{javascript:`FUNCTION ignore neutral seats until a special seat is chosen
    If the only passenger has the only seat, return certainty
    Otherwise follow the chain of displaced passengers
        An ordinary seat passes the decision along while both special seats remain available
    Use the equal chances of the first and last special seats to return one half`,python:`FUNCTION ignore neutral seats until a special seat is chosen
    If the only passenger has the only seat, return certainty
    Otherwise follow the chain of displaced passengers
        An ordinary seat passes the decision along while both special seats remain available
    Use the equal chances of the first and last special seats to return one half`},example:`n = 3
Output = 0.5`}],t=[{args:[3],want:.5},{args:[1],want:1},{args:[5],want:.5}],a={descriptionMarkdown:e,solutions:s,cases:t};export{t as cases,a as default,e as descriptionMarkdown,s as solutions};
