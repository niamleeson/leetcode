const e=`Given the values of two chains in their current order, return their alternating order starting with the first. The first chain is the same length as the second or one node longer.

**Examples**

\`\`\`text
left = [1, 2, 3]
right = [5, 4]
Output = [1, 5, 2, 4, 3]
\`\`\`

\`\`\`text
left = [1]
right = []
Output = [1]
\`\`\``,n=[{title:"Weave two short chains",intuition:"Reversing the second half exposes the original tail in the order needed for weaving.",approach:"Alternate one value from each half and handle the possible middle node at the end.",hints:["Pair the two current heads before advancing."],code:`function solve(left, right) {
    let order = [];
    for (let i = 0; i < right.length; i++) {
        order.push(left[i]);
        order.push(right[i]);
    }
    if (left.length > right.length) {
        order.push(left.at(-1));
    }
    return order;
}`,pythonCode:`def solve(left, right):
    order = []
    for i in range(len(right)):
        order.append(left[i])
        order.append(right[i])
    if len(left) > len(right):
        order.append(left[-1])
    return order`,englishPseudocode:{javascript:`FUNCTION weave two chain orders
    For every available pair:
        Take one node from the first half
        Take one node from the second half
    Attach any final unpaired node from the first half
    Return the visit order`,python:`FUNCTION weave two chain orders
    For every available pair:
        Take one node from the first half
        Take one node from the second half
    Attach any final unpaired node from the first half
    Return the visit order`},walkthrough:`1. Given left [1,2,3] and reversed right [5,4], take 1 then 5.
2. Take 2 then 4.
3. Only 3 remains. Return [1,5,2,4,3].`,pythonWalkthrough:`1. Given left [1,2,3] and reversed right [5,4], take 1 then 5.
2. Take 2 then 4.
3. Only 3 remains. Return [1,5,2,4,3].`,explanation:"The in-place list version stores each successor before splicing the two current nodes together.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"Number of input elements."},example:`left = [1, 2, 3]
right = [5, 4]
Output = [1, 5, 2, 4, 3]`}],t=[{args:[[1,2,3],[5,4]],want:[1,5,2,4,3]},{args:[[1],[]],want:[1]}],r={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,r as default,e as descriptionMarkdown,n as solutions};
