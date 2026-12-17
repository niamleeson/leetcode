const e="Write solve(factors). Each positive integer describes a different item type, even when two values match. For every index i, count the other indices j whose factor is divisible by factors[i]. Return the counts in the original order. Use at most 1,000 types.\n\n**Examples**\n\n```text\nfactors = [2, 4, 2, 3]\nOutput = [2, 0, 2, 0]\n```\n\n```text\nfactors = [1, 2, 4]\nOutput = [2, 1, 0]\n```",t={question:"Should two different indices with factor 2 earn a reward from each other? Which comparison must exclude the item itself?",answer:"Yes. Compare indices to skip only the same item type. Then test whether the other factor is a multiple of the current one."},n=[{title:"Count the other eligible types",intuition:"An item with factor 2 can unlock an item with factor 6. Reversing those roles changes the result. Each count belongs to the buyer of one specific type.",approach:"For each buyer inspect every other index. Count a reward when dividing the other factor by the buyer’s factor leaves zero remainder.",hints:["Choose a buyer and a possible gift. Which factor divides which?","Two equal entries still describe two item types."],code:`function solve(factors) {
    const rewards = Array(factors.length).fill(0);
    for (let i = 0; i < factors.length; i++) {
        for (let j = 0; j < factors.length; j++) {
            if (i !== j && factors[j] % factors[i] === 0) {
                rewards[i]++;
            }
        }
    }
    return rewards;
}`,pythonCode:`def solve(factors):
    rewards = [0] * len(factors)
    for i, buyer in enumerate(factors):
        for j, gift in enumerate(factors):
            if i != j and gift % buyer == 0:
                rewards[i] += 1
    return rewards`,englishPseudocode:{javascript:`FUNCTION count possible rewards
    Start each count at zero
    For each buyer index
        Visit every other index
        If the buyer factor divides the other factor, add one to this buyer’s count
    Return the counts`,python:`FUNCTION count possible rewards
    Start each count at zero
    For each buyer index
        Visit every other index
        If the buyer factor divides the other factor, add one to this buyer’s count
    Return the counts`},walkthrough:`1. At index 0, factor 2 divides the 4 and the other 2. Count 2.
2. Factor 4 has no other multiple. At index 2, the other 2 and the 4 qualify.
3. Factor 3 has no other multiple. Return [2, 0, 2, 0].`,pythonWalkthrough:`1. At index 0, factor 2 divides the 4 and the other 2. Count 2.
2. Factor 4 has no other multiple. At index 2, the other 2 and the 4 qualify.
3. Factor 3 has no other multiple. Return [2, 0, 2, 0].`,explanation:"The two loops inspect every ordered pair exactly once. A duplicate factor at another index is a valid gift. These counts describe available rewards. The number collected depends on the sale rules and the number of paid copies.",timeComplexity:"O(n²)",spaceComplexity:"O(n) including the returned counts",variables:{n:"number of item types"},example:`factors = [2, 4, 2, 3]
Output = [2, 0, 2, 0]`}],r=[{args:[[2,4,2,3]],want:[2,0,2,0]},{args:[[1,2,4]],want:[2,1,0]},{args:[[7]],want:[0]},{args:[[3,3,3]],want:[2,2,2]},{args:[[5,6,7]],want:[0,0,0]}],o={descriptionMarkdown:e,designCheck:t,solutions:n,cases:r};export{r as cases,o as default,e as descriptionMarkdown,t as designCheck,n as solutions};
