const e=`frames holds [prefix,repeat] pairs for open groups. When a new opening bracket appears, save the current prefix and count. Return [updated frames,new inner text,new inner digit count].

**Examples**

\`\`\`text
frames = [["a", 2]]
prefix = "b"
count = 3
Output = [[["a", 2], ["b", 3]], "", 0]
\`\`\`

\`\`\`text
frames = []
prefix = ""
count = 12
Output = [[["", 12]], "", 0]
\`\`\``,n=[{title:"Save the outer frame when a group opens",intuition:"The earlier prefix and repeat count must outlive the inner scan and must be restored together in last-opened order.",approach:"Push a frame before clearing the working text and digit count.",hints:["Which state will the closing bracket need once the inner text is complete?"],code:`function solve(frames, prefix, count) {
    frames.push([prefix, count]);
    return [frames, "", 0];
}`,pythonCode:`def solve(frames, prefix, count):
    frames.append([prefix,count])
    return [frames,"",0]`,englishPseudocode:{javascript:`FUNCTION open a nested repetition group
    Save the current prefix and repeat count together above older frames
    Start the inner text empty
    Reset the number accumulator for any inner counts
    Return the saved frames and fresh inner state`,python:`FUNCTION open a nested repetition group
    Save the current prefix and repeat count together above older frames
    Start the inner text empty
    Reset the number accumulator for any inner counts
    Return the saved frames and fresh inner state`},walkthrough:`1. In a2[b3[c]], the outer frame [a,2] is already saved. The new [ follows inner prefix b and repeat count 3.
2. Save [b,3] above [a,2]. Begin fresh text and a fresh count.
3. Return [[[a,2],[b,3]],"",0].`,pythonWalkthrough:`1. In a2[b3[c]], the outer frame [a,2] is already saved. The new [ follows inner prefix b and repeat count 3.
2. Save [b,3] above [a,2]. Begin fresh text and a fresh count.
3. Return [[[a,2],[b,3]],"",0].`,explanation:"The full implementations use parallel stacks for prefixes and counts. Entries at the same depth form exactly this pair.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`frames = [["a", 2]]
prefix = "b"
count = 3
Output = [[["a", 2], ["b", 3]], "", 0]`}],t=[{args:[[["a",2]],"b",3],want:[[["a",2],["b",3]],"",0]},{args:[[],"",12],want:[[["",12]],"",0]}],a={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,a as default,e as descriptionMarkdown,n as solutions};
