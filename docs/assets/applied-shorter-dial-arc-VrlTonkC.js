const e=`A ring has size numbered slots from zero to size minus one. Given valid slots a and b, return the minimum number of one-slot turns in either direction needed to move between them. Size is positive.

**Examples**

\`\`\`text
size = 10
a = 9
b = 1
Output = 2
\`\`\`

\`\`\`text
size = 10
a = 2
b = 6
Output = 4
\`\`\``,t=[{title:"Choose the shorter way around a dial",intuition:"The direct gap and the wrapped gap partition the ring. The cheaper of those two routes is enough.",approach:"Measure the direct numerical gap between the slots. Find the other arc by removing that gap from the ring size. Return the shorter arc.",hints:["If the straight gap uses eight of ten edges, how many edges go the other way?"],code:`function solve(size, a, b) {
    const gap = Math.abs(a - b);
    return Math.min(gap, size - gap);
}`,pythonCode:`def solve(size, a, b):
    gap = abs(a - b)
    return min(gap, size - gap)`,englishPseudocode:{javascript:`FUNCTION Choose the shorter way around a dial with size, a, b
    Measure the direct numerical gap between the slots.
    Find the other arc by removing that gap from the ring size.
    Return the shorter arc.`,python:`FUNCTION Choose the shorter way around a dial with size, a, b
    Measure the direct numerical gap between the slots.
    Find the other arc by removing that gap from the ring size.
    Return the shorter arc.`},walkthrough:`1. On a size-10 ring the direct numerical gap from 9 to 1 is 8.
2. The wraparound route 9 → 0 → 1 takes 2 turns. Return 2.`,pythonWalkthrough:`1. On a size-10 ring the direct numerical gap from 9 to 1 is 8.
2. The wraparound route 9 → 0 → 1 takes 2 turns. Return 2.`,explanation:"Every minimal path between two points on a ring follows one arc without reversing direction.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`size = 10
a = 9
b = 1
Output = 2`}],n=[{args:[10,9,1],want:2},{args:[10,2,6],want:4},{args:[1,0,0],want:0}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
