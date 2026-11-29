const e=`A circular array of positive capacity k holds size candidate indices (1 ≤ size < k), starting at head. Return [newest occupied slot,next free slot].

**Examples**

\`\`\`text
k = 3
head = 2
size = 2
Output = [0, 1]
\`\`\`

\`\`\`text
k = 5
head = 1
size = 3
Output = [3, 4]
\`\`\``,t=[{title:"Locate the ends of a wrapped candidate queue",intuition:"Logical queue order can cross the end of physical storage. The offset of the final occupied slot is one smaller than the live count.",approach:"Offset both positions from the head and take their remainders by the capacity.",hints:["List the occupied slots in logical order before naming the next free slot."],code:`function solve(k, head, size) {
    let back = ((head + size) - 1) % k;
    let free = (head + size) % k;
    return [back, free];
}`,pythonCode:`def solve(k, head, size):
    back = (head+size-1) % k
    free = (head+size) % k
    return [back,free]`,englishPseudocode:{javascript:`FUNCTION locate ring queue slots
    From the head, advance one fewer step than the live count to reach the newest entry
    Advance one more slot for insertion
    Wrap either position at the capacity and return both`,python:`FUNCTION locate ring queue slots
    From the head, advance one fewer step than the live count to reach the newest entry
    Advance one more slot for insertion
    Wrap either position at the capacity and return both`},walkthrough:`1. Three slots have head 2 and size 2. The live slots are 2 then 0.
2. The newest slot is 0, and the free slot after it is 1.
3. Return [0,1].`,pythonWalkthrough:`1. Three slots have head 2 and size 2. The live slots are 2 then 0.
2. The newest slot is 0, and the free slot after it is 1.
3. Return [0,1].`,explanation:"JavaScript uses these physical slots to inspect and append candidates. Python’s deque handles the same wraparound internally.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`k = 3
head = 2
size = 2
Output = [0, 1]`}],n=[{args:[3,2,2],want:[0,1]},{args:[5,1,3],want:[3,4]}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
