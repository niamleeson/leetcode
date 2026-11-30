const t=`Return the minimum flips to make every top equal to target, or -1 if a single domino makes it impossible.

**Examples**

\`\`\`text
tops = [2, 5, 4]
bottoms = [1, 2, 2]
target = 2
Output = 2
\`\`\`

\`\`\`text
tops = [2, 4]
bottoms = [5, 3]
target = 2
Output = -1
\`\`\``,e=[{title:"Make the top row equal to one given number",intuition:"Once the target and upward row are fixed, every required flip is forced.",approach:"Walk the columns. Count a flip whenever only the bottom face matches, and stop if neither face matches.",hints:["Can success on a later domino repair an earlier domino with no matching face?"],code:`function solve(tops, bottoms, target) {
    let flips = 0;
    for (let i = 0; i < tops.length; i++) {
        if (tops[i] === target) continue;
        if (bottoms[i] !== target) return -1;
        flips++;
    }
    return flips;
}`,pythonCode:`def solve(tops, bottoms, target):
    flips = 0
    for top, bottom in zip(tops, bottoms):
        if top == target:
            continue
        if bottom != target:
            return -1
        flips += 1
    return flips`,englishPseudocode:{javascript:`FUNCTION make the top row equal to one given number
    Begin with zero flips
    Visit both faces of each domino
        If the top already matches, move on
        If both faces miss, report that the whole row is impossible
        Otherwise count the required flip
    Return the total flips`,python:`FUNCTION make the top row equal to one given number
    Begin with zero flips
    Visit both faces of each domino
        If the top already matches, move on
        If both faces miss, report that the whole row is impossible
        Otherwise count the required flip
    Return the total flips`},explanation:"Every counted rotation is necessary for the particular top row you chose. If every column can be satisfied, these forced choices are also sufficient.",walkthrough:"For tops=[2,5,4], bottoms=[1,2,2], target=2, the first top already fits. The next two need their bottom faces. Count 0, then 1, then 2 flips.",pythonWalkthrough:"For tops=[2,5,4], bottoms=[1,2,2], target=2, the first top already fits. The next two need their bottom faces. Count 0, then 1, then 2 flips.",example:`tops = [2, 5, 4]
bottoms = [1, 2, 2]
target = 2
Output = 2`,timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"number of dominoes"}}],o=[{args:[[2,5,4],[1,2,2],2],want:2},{args:[[2,4],[5,3],2],want:-1}],n={descriptionMarkdown:t,solutions:e,cases:o};export{o as cases,n as default,t as descriptionMarkdown,e as solutions};
