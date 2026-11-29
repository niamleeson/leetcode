const e=`Each boat carries at most two riders with combined weight at most limit. Every rider fits alone. Return the fewest boats that carry everyone.

**Examples**

\`\`\`text
weights = [3, 2, 2, 1]
limit = 3
Output = 3
\`\`\`

\`\`\`text
weights = []
limit = 3
Output = 0
\`\`\``,t=[{title:"Count boats for the whole dock",intuition:"If the lightest rider cannot share with the heaviest, nobody can.",approach:"Line the riders up from lightest to heaviest. While anyone is waiting: Give the heaviest rider a boat. If the lightest other rider fits, seat them together. Remove the seated riders and count the boat. Return the number of boats.",hints:["If the lightest rider cannot share with the heaviest, nobody can."],code:`function solve(weights, limit) {
    const line = [...weights].sort((a, b) => a - b);
    let left = 0;
    let right = line.length - 1;
    let boats = 0;
    while (left <= right) {
        if (left < right && line[left] + line[right] <= limit) left++;
        right--;
        boats++;
    }
    return boats;
}`,pythonCode:`def solve(weights, limit):
    line = sorted(weights)
    left, right = 0, len(line) - 1
    boats = 0
    while left <= right:
        if left < right and line[left] + line[right] <= limit:
            left += 1
        right -= 1
        boats += 1
    return boats`,englishPseudocode:{javascript:`FUNCTION Count boats for the whole dock
    Line the riders up from lightest to heaviest.
    While anyone is waiting:
        Give the heaviest rider a boat.
        If the lightest other rider fits, seat them together.
        Remove the seated riders and count the boat.
    Return the number of boats.`,python:`FUNCTION Count boats for the whole dock
    Line the riders up from lightest to heaviest.
    While anyone is waiting:
        Give the heaviest rider a boat.
        If the lightest other rider fits, seat them together.
        Remove the seated riders and count the boat.
    Return the number of boats.`},walkthrough:`1. Sort the dock into [1, 2, 2, 3].
2. Give 3 a boat alone because even 1 would exceed 3.
3. Pair 1 with 2. One 2 remains and takes the third boat.`,pythonWalkthrough:`1. Sort the dock into [1, 2, 2, 3].
2. Give 3 a boat alone because even 1 would exceed 3.
3. Pair 1 with 2. One 2 remains and takes the third boat.`,explanation:"When a pair fits, exchange partners in an optimal arrangement to put the lightest with the heaviest. The displaced rider fits wherever the heavier partner had sat. This preserves the boat count.",timeComplexity:"O(N log N)",spaceComplexity:"O(N)",variables:{N:"number of riders"},example:`weights = [3, 2, 2, 1]
limit = 3
Output = 3`}],n=[{args:[[3,2,2,1],3],want:3},{args:[[],3],want:0},{args:[[5,1,3],5],want:2},{args:[[5,1,2],5],want:2}],i={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,i as default,e as descriptionMarkdown,t as solutions};
