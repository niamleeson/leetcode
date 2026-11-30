const t=`Return all nonempty slices of a short string s that end at index r. List them in order of increasing start index. Assume r is valid.

**Examples**

\`\`\`text
s = "abc"
r = 2
Output = ["abc", "bc", "c"]
\`\`\`

\`\`\`text
s = "za"
r = 0
Output = ["z"]
\`\`\``,n=[{title:"List all slices ending at one index",intuition:"Moving the start changes which earlier characters are included. Grouping by the right endpoint counts each slice in one group.",approach:"Keep the end index fixed and move the start from the front of the string to that end, copying one slice each time.",hints:["What is the shortest possible slice ending here?"],code:`function solve(s, r) {
    const out = [];
    for (let l = 0; l <= r; l++) out.push(s.slice(l, r + 1));
    return out;
}`,pythonCode:`def solve(s, r):
    out = []
    for l in range(r + 1):
        out.append(s[l:r + 1])
    return out`,englishPseudocode:{javascript:`FUNCTION list all slices ending at one index
    Hold the right endpoint fixed
    For every start from the first position through that endpoint
        Copy the characters from this start through the endpoint, including both
    Return all the slices`,python:`FUNCTION list all slices ending at one index
    Hold the right endpoint fixed
    For every start from the first position through that endpoint
        Copy the characters from this start through the endpoint, including both
    Return all the slices`},explanation:"The final slice is the one-character slice starting at the end itself. Including that start prevents an off-by-one omission.",walkthrough:"For abc with r=2, start 0 gives abc, start 1 gives bc and start 2 gives c. All contain the final c.",pythonWalkthrough:"For abc with r=2, start 0 gives abc, start 1 gives bc and start 2 gives c. All contain the final c.",example:`s = "abc"
r = 2
Output = ["abc", "bc", "c"]`,timeComplexity:"O(K²)",spaceComplexity:"O(K²)",variables:{K:"number of possible starts through r, including the output characters copied"}}],e=[{args:["abc",2],want:["abc","bc","c"]},{args:["za",0],want:["z"]}],i={descriptionMarkdown:t,solutions:n,cases:e};export{e as cases,i as default,t as descriptionMarkdown,n as solutions};
