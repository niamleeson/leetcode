const e=`Write solve(ids, width). The list ids gives one integer label at every start of a block of width elements. Combine two adjacent blocks into a block of twice that width. Return one new ID for each possible start, assigning 0 to the first distinct pair, 1 to the next, and so on. Reuse an ID whenever the same ordered pair returns. The labels can also be the original numbers when width is 1.

**Examples**

\`\`\`text
ids = [3, 7, 3, 7, 3]
width = 1
Output = [0, 1, 0, 1]
\`\`\`

\`\`\`text
ids = [0, 1, 0, 1]
width = 2
Output = [0, 1]
\`\`\``,t={question:"If a block starts at i and covers two values, where does the block immediately after it start? Why would advancing i by two miss a window?",answer:"Its neighbor starts at i + 2. Move the next candidate start by one so that overlapping windows get their own labels."},a=[{title:"Give equal pairs the same ID",intuition:"You can compare two long sequences by comparing their first halves and then their second halves. Once each half has a label, two numbers describe the entire block.",approach:"For every start with a complete second half, use the two labels as a dictionary key. Number new keys in the order they appear. Save one result per start.",hints:["When width is 2, which entries identify the halves of the window starting at 1?","Keep the pair ordered. For instance, 1 followed by 11 must differ from 11 followed by 1."],code:`function solve(ids, width) {
    const labels = new Map();
    const result = [];
    for (let start = 0; start + width < ids.length; start++) {
        const key = ids[start] + "," + ids[start + width];
        if (!labels.has(key)) labels.set(key, labels.size);
        result.push(labels.get(key));
    }
    return result;
}`,pythonCode:`def solve(ids, width):
    labels = {}
    result = []
    for start in range(len(ids) - width):
        key = (ids[start], ids[start + width])
        if key not in labels:
            labels[key] = len(labels)
        result.append(labels[key])
    return result`,englishPseudocode:{javascript:`FUNCTION double the block width
    Start an empty dictionary and output list
    For each start with a label one width ahead
        Read the two labels in order
        Assign a fresh ID to a new pair
        Append its ID
    Return the list`,python:`FUNCTION double the block width
    Start an empty dictionary and output list
    For each start with a label one width ahead
        Read the two labels in order
        Assign a fresh ID to a new pair
        Append its ID
    Return the list`},walkthrough:`1. Width 1 makes the input values the labels. At start 0, assign (3, 7) ID 0.
2. At start 1, assign the reversed pair (7, 3) ID 1.
3. Starts 2 and 3 repeat those pairs. Return [0, 1, 0, 1].
4. On a second call with width 2, pair starts 0 and 2, then 1 and 3. The two different length-four blocks get [0, 1].`,pythonWalkthrough:`1. Width 1 makes the input values the labels. At start 0, assign (3, 7) ID 0.
2. At start 1, assign the reversed pair (7, 3) ID 1.
3. Starts 2 and 3 repeat those pairs. Return [0, 1, 0, 1].
4. On a second call with width 2, pair starts 0 and 2, then 1 and 3. The two different length-four blocks get [0, 1].`,explanation:"At a fixed width, equal labels stand for equal sequences. Two doubled blocks match exactly when both half labels match in order. This lets you double again with a fresh dictionary. The IDs only have meaning within their own width.",timeComplexity:"O(n) expected",spaceComplexity:"O(n)",variables:{n:"number of input labels"},example:`ids = [3, 7, 3, 7, 3]
width = 1
Output = [0, 1, 0, 1]`}],n=[{args:[[3,7,3,7,3],1],want:[0,1,0,1]},{args:[[0,1,0,1],2],want:[0,1]},{args:[[9],1],want:[]},{args:[[1,11,1],1],want:[0,1]},{args:[[2,2,2,2],2],want:[0,0]},{args:[[0,1,0,1,0],2],want:[0,1,0]}],s={descriptionMarkdown:e,designCheck:t,solutions:a,cases:n};export{n as cases,s as default,e as descriptionMarkdown,t as designCheck,a as solutions};
