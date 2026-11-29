const e=`Given parallel values and nextNode arrays, follow a finite chain from head and return its values in visit order. Node number -1 means the end.

**Examples**

\`\`\`text
values = [4, 5, 7]
nextNode = [1, -1, 0]
head = 2
Output = [7, 4, 5]
\`\`\`

\`\`\`text
values = []
nextNode = []
head = -1
Output = []
\`\`\``,n=[{title:"Read a chain until it ends",intuition:"The end marker can never be a valid node number here.",approach:"Record the current value, then advance by its stored link.",hints:["Stop before reading a node numbered -1."],code:`function solve(values, nextNode, head) {
    let order = [];
    let node = head;
    while (node !== -1) {
        order.push(values[node]);
        node = nextNode[node];
    }
    return order;
}`,pythonCode:`def solve(values, nextNode, head):
    order = []
    node = head
    while node != -1:
        order.append(values[node])
        node = nextNode[node]
    return order`,englishPseudocode:{javascript:`FUNCTION read the chain
    Start at the head
    While standing at a node:
        Record its value
        Follow its outgoing link
    Return the recorded values`,python:`FUNCTION read the chain
    Start at the head
    While standing at a node:
        Record its value
        Follow its outgoing link
    Return the recorded values`},walkthrough:`1. Head 2 stores 7 and points to 0.
2. Node 0 stores 4 and points to 1.
3. Node 1 stores 5 and ends the chain. Return [7,4,5].`,pythonWalkthrough:`1. Head 2 stores 7 and points to 0.
2. Node 0 stores 4 and points to 1.
3. Node 1 stores 5 and ends the chain. Return [7,4,5].`,explanation:"The walk follows the pointers and leaves their order unchanged.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"Number of reachable nodes."},example:`values = [4, 5, 7]
nextNode = [1, -1, 0]
head = 2
Output = [7, 4, 5]`}],t=[{args:[[4,5,7],[1,-1,0],2],want:[7,4,5]},{args:[[],[],-1],want:[]}],o={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,o as default,e as descriptionMarkdown,n as solutions};
