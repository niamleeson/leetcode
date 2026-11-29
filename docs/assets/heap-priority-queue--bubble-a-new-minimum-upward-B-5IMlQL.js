const e=`Given a valid min-heap and a new value, append it and repair the heap by moving it up. Return the resulting array.

**Examples**

\`\`\`text
heap = [2, 5, 3]
value = 1
Output = [1, 2, 3, 5]
\`\`\`

\`\`\`text
heap = []
value = 9
Output = [9]
\`\`\`

\`\`\`text
heap = [2]
value = 4
Output = [2, 4]
\`\`\``,n=[{title:"Bubble a new minimum upward",intuition:"Appending to a heap can violate ordering only on the new node’s path to the root.",approach:"Walk upward until the parent already belongs above the inserted value.",hints:["Keep the new value aside and slide larger parents into the hole."],code:`function solve(heap, value) {
    heap.push(value);
    let i = heap.length - 1;
    while (i > 0) {
        let p = Math.floor((i - 1) / (2));
        if (heap[p] <= value) {
            break;
        }
        heap[i] = heap[p];
        i = p;
    }
    heap[i] = value;
    return heap;
}`,pythonCode:`def solve(heap, value):
    heap.append(value)
    i = len(heap)-1
    while i > 0:
        p = (i-1) // 2
        if heap[p] <= value:
            break
        heap[i] = heap[p]
        i = p
    heap[i] = value
    return heap`,englishPseudocode:{javascript:`FUNCTION insert into a min-heap
    Reserve a slot at the end for the new value
    While its parent is bigger:
        Move the parent down into the open slot
        Continue from the parent slot
    Place the value in its final open slot and return the heap`,python:`FUNCTION insert into a min-heap
    Reserve a slot at the end for the new value
    While its parent is bigger:
        Move the parent down into the open slot
        Continue from the parent slot
    Place the value in its final open slot and return the heap`},walkthrough:`1. Insert 1 into [2,5,3]. The new slot is 3.
2. Move parent 5 down to slot 3, then root 2 down to slot 1.
3. Place 1 at the root. Return [1,2,3,5].`,pythonWalkthrough:`1. Insert 1 into [2,5,3]. The new slot is 3.
2. Move parent 5 down to slot 3, then root 2 down to slot 1.
3. Place 1 at the root. Return [1,2,3,5].`,explanation:"A complete binary tree has logarithmic height, which bounds the number of moved values.",timeComplexity:"O(log(N + 2))",spaceComplexity:"O(1)",variables:{N:"Number of input elements."},example:`heap = [2, 5, 3]
value = 1
Output = [1, 2, 3, 5]`}],t=[{args:[[2,5,3],1],want:[1,2,3,5]},{args:[[],9],want:[9]},{args:[[2],4],want:[2,4]}],a={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,a as default,e as descriptionMarkdown,n as solutions};
