const t=`first has room for all remaining values. i is its last unread slot or −1. In second, j is the last unread slot and is at least 0. write is the last unfilled output slot in first. Perform one merge write. Return [first,new i,new j,new write], taking from second on a tie.

**Examples**

\`\`\`text
first = [1, 4, 0, 0]
second = [2, 3]
i = 1
j = 1
write = 3
Output = [[1, 4, 0, 4], 0, 1, 2]
\`\`\`

\`\`\`text
first = [0, 0]
second = [3, 5]
i = -1
j = 1
write = 1
Output = [[0, 5], -1, 0, 0]
\`\`\``,e=[{title:"Write one merged value without overwriting input",intuition:"Output capacity is separate from the last real input slot. Filling from behind protects unread entries in the first array.",approach:"Compare only live input tails and put the greater one at the current output position.",hints:["Move the winning source pointer and the destination pointer; leave the losing source available."],code:`function solve(first, second, i, j, write) {
    if (i >= 0 && first[i] > second[j]) {
        first[write] = first[i];
        i -= 1;
    } else {
        first[write] = second[j];
        j -= 1;
    }
    return [first, i, j, write - 1];
}`,pythonCode:`def solve(first, second, i, j, write):
    if i >= 0 and first[i] > second[j]:
        first[write] = first[i]
        i -= 1
    else:
        first[write] = second[j]
        j -= 1
    return [first,i,j,write-1]`,englishPseudocode:{javascript:`FUNCTION write the next merged tail
    If the first input still has a larger tail, take it and retire its slot
    Otherwise take the second tail and retire its slot
    Write at the destination’s open end
    Return the updated array and the three remaining cursor positions`,python:`FUNCTION write the next merged tail
    If the first input still has a larger tail, take it and retire its slot
    Otherwise take the second tail and retire its slot
    Write at the destination’s open end
    Return the updated array and the three remaining cursor positions`},walkthrough:`1. In first=[1,4,0,0], second=[2,3], i=1, j=1, write=3. The zeros are spare capacity.
2. Four wins, so place it in slot 3. Only the first input cursor moves backward.
3. Return [[1,4,0,4],0,1,2].`,pythonWalkthrough:`1. In first=[1,4,0,0], second=[2,3], i=1, j=1, write=3. The zeros are spare capacity.
2. Four wins, so place it in slot 3. Only the first input cursor moves backward.
3. Return [[1,4,0,4],0,1,2].`,explanation:"When the second source empties, remaining entries of the first source already occupy their final positions.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`first = [1, 4, 0, 0]
second = [2, 3]
i = 1
j = 1
write = 3
Output = [[1, 4, 0, 4], 0, 1, 2]`}],n=[{args:[[1,4,0,0],[2,3],1,1,3],want:[[1,4,0,4],0,1,2]},{args:[[0,0],[3,5],-1,1,1],want:[[0,5],-1,0,0]}],i={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,i as default,t as descriptionMarkdown,e as solutions};
