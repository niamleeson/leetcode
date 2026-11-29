const t=`Count all nonempty contiguous stretches of an integer row with sum equal to target. Numbers may be negative.

**Examples**

\`\`\`text
nums = [1, -1, 1]
target = 1
Output = 3
\`\`\`

\`\`\`text
nums = [0, 0]
target = 0
Output = 3
\`\`\``,e=[{args:[[1,-1,1],1],want:3},{args:[[0,0],0],want:3}],n=[{title:"Count whole stretches with a given total",intuition:"Two running totals delimit a target stretch when their difference is target. Every earlier occurrence supplies a different start.",approach:"Count the empty prefix as one earlier zero total. Carry a running total and answer. For each new entry. Return the count.",hints:["Which earlier total represents a stretch starting at position zero?"],code:`function solve(nums, target) {
    const counts = new Map([[0, 1]]);
    let total = 0;
    let answer = 0;
    for (const value of nums) {
        total += value;
        answer += counts.get(total - target) ?? 0;
        counts.set(total, (counts.get(total) ?? 0) + 1);
    }
    return answer;
}`,pythonCode:`def solve(nums, target):
    counts = {0: 1}
    total = 0
    answer = 0
    for value in nums:
        total += value
        answer += counts.get(total - target, 0)
        counts[total] = counts.get(total, 0) + 1
    return answer`,englishPseudocode:{javascript:`FUNCTION count whole stretches with a given total
    Count the empty prefix as one earlier zero total
    Carry a running total and answer
    For each new entry:
        Extend the total through this entry
        Add the number of earlier totals that could start a target stretch
        Record this total as a possible start for future endings
    Return the count`,python:`FUNCTION count whole stretches with a given total
    Count the empty prefix as one earlier zero total
    Carry a running total and answer
    For each new entry:
        Extend the total through this entry
        Add the number of earlier totals that could start a target stretch
        Record this total as a possible start for future endings
    Return the count`},walkthrough:`1. For [1,-1,1] with target 1, start with one empty prefix of total 0.
2. After the first 1 the total is 1. One earlier zero makes one stretch.
3. After -1 the total is 0. No earlier -1 exists. Record a second zero.
4. After the last 1 both zeros make a stretch. Return 3.`,pythonWalkthrough:`1. For [1,-1,1] with target 1, start with one empty prefix of total 0.
2. After the first 1 the total is 1. One earlier zero makes one stretch.
3. After -1 the total is 0. No earlier -1 exists. Record a second zero.
4. After the last 1 both zeros make a stretch. Return 3.`,explanation:"Recording the current prefix after checking prevents counting a zero-length stretch for target zero.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"number of entries; expected constant time per hash operation"},example:`nums = [1, -1, 1]
target = 1
Output = 3`}],r={descriptionMarkdown:t,cases:e,solutions:n};export{e as cases,r as default,t as descriptionMarkdown,n as solutions};
