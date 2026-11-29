const n=`The first used entries of nums are sorted. Its remaining slots are placeholders, one for each entry of the sorted row incoming. Fill nums from the back and return it in ascending order. Ignore the original placeholder values.

**Examples**

\`\`\`text
nums = [2, 5, 0, 0]
used = 2
incoming = [1, 4]
Output = [1, 2, 4, 5]
\`\`\`

\`\`\`text
nums = [0, 0]
used = 0
incoming = [1, 1]
Output = [1, 1]
\`\`\``,e=[{args:[[2,5,0,0],2,[1,4]],want:[1,2,4,5]},{args:[[0,0],0,[1,1]],want:[1,1]}],t=[{title:"Merge into the empty slots at the back",intuition:"The largest unused value belongs at the last unfilled slot. Writing there leaves all unread entries safe.",approach:"Point at the last real entry in each input and the last output slot. While incoming still has an entry. Return the filled row.",hints:["When the incoming row runs out, where are the remaining original entries?"],code:`function solve(nums, used, incoming) {
    let i = (used - 1);
    let j = (incoming.length - 1);
    let write = (nums.length - 1);
    while ((j >= 0)) {
        if (((i >= 0) && (nums[i] > incoming[j]))) {
            nums[write] = nums[i];
            i -= 1;
        } else {
            nums[write] = incoming[j];
            j -= 1;
        }
        write -= 1;
    }
    return nums;
}`,pythonCode:`def solve(nums, used, incoming):
    i = used - 1
    j = len(incoming) - 1
    write = len(nums) - 1
    while j >= 0:
        if i >= 0 and nums[i] > incoming[j]:
            nums[write] = nums[i]
            i -= 1
        else:
            nums[write] = incoming[j]
            j -= 1
        write -= 1
    return nums`,englishPseudocode:{javascript:`FUNCTION merge into the empty slots at the back
    Point at the last real entry in each input and the last output slot
    While incoming still has an entry:
        If the remaining original entry is larger, place it in the output slot and move its pointer left
        Otherwise place the incoming entry there and move its pointer left
        Move the output slot left
    Return the filled row`,python:`FUNCTION merge into the empty slots at the back
    Point at the last real entry in each input and the last output slot
    While incoming still has an entry:
        If the remaining original entry is larger, place it in the output slot and move its pointer left
        Otherwise place the incoming entry there and move its pointer left
        Move the output slot left
    Return the filled row`},walkthrough:`1. Fill [2,5,0,0] from [1,4]. Compare 5 and 4; put 5 in slot 3.
2. Compare 2 and 4; put 4 in slot 2. Compare 2 and 1; put 2 in slot 1.
3. Only incoming 1 remains. Put it in slot 0 and return [1,2,4,5].`,pythonWalkthrough:`1. Fill [2,5,0,0] from [1,4]. Compare 5 and 4; put 5 in slot 3.
2. Compare 2 and 4; put 4 in slot 2. Compare 2 and 1; put 2 in slot 1.
3. Only incoming 1 remains. Put it in slot 0 and return [1,2,4,5].`,explanation:"As long as incoming still has an entry, the write slot is strictly after all unread originals.",timeComplexity:"O(N + M)",spaceComplexity:"O(1)",variables:{N:"number of original entries",M:"number of incoming entries"},example:`nums = [2, 5, 0, 0]
used = 2
incoming = [1, 4]
Output = [1, 2, 4, 5]`}],i={descriptionMarkdown:n,cases:e,solutions:t};export{e as cases,i as default,n as descriptionMarkdown,t as solutions};
