const e=`A ring contains size live entries starting at head. Return their front and rear values. Return an empty list for an empty ring. The array stores physical slots and may contain stale values outside the live range.

**Examples**

\`\`\`text
slots = ["B", "C", "D"]
head = 0
size = 3
Output = ["B", "D"]
\`\`\`

\`\`\`text
slots = ["C", "D", "B"]
head = 2
size = 2
Output = ["B", "C"]
\`\`\``,t=[{title:"Read the ends after reusing a queue slot",intuition:"The last live entry is one slot before the next insertion position, counted in circular order.",approach:"Check for emptiness before reading any physical slot. Find the rear by walking size minus one positions from the front.",hints:["How many moves separate the first and last members of a group of three?"],code:`function solve(slots, head, size) {
    if (size === 0) return [];
    const rear = (head + size - 1) % slots.length;
    return [slots[head], slots[rear]];
}`,pythonCode:`def solve(slots, head, size):
    if size == 0:
        return []
    rear = (head + size - 1) % len(slots)
    return [slots[head], slots[rear]]`,englishPseudocode:{javascript:`FUNCTION read the ends after reusing a queue slot
    If there are no live entries, return an empty list
    Find the last live slot by wrapping from the head across the other entries
    Return the values in the first and last live slots`,python:`FUNCTION read the ends after reusing a queue slot
    If there are no live entries, return an empty list
    Find the last live slot by wrapping from the head across the other entries
    Return the values in the first and last live slots`},walkthrough:`1. The slots are [B,C,D] after reusing a freed slot, with head 0 and size 3.
2. The front is B. Two circular steps from slot 0 reach slot 2, holding D.
3. Return ["B","D"].`,pythonWalkthrough:`1. The slots are [B,C,D] after reusing a freed slot, with head 0 and size 3.
2. The front is B. Two circular steps from slot 0 reach slot 2, holding D.
3. Return ["B","D"].`,explanation:"Empty and full queues can have matching physical cursor positions. Use the logical size to tell them apart.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`slots = ["B", "C", "D"]
head = 0
size = 3
Output = ["B", "D"]`}],s=[{args:[["B","C","D"],0,3],want:["B","D"]},{args:[["C","D","B"],2,2],want:["B","C"]},{args:[["old"],0,0],want:[]}],n={descriptionMarkdown:e,solutions:t,cases:s};export{s as cases,n as default,e as descriptionMarkdown,t as solutions};
