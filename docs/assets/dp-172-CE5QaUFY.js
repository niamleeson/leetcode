const e=`A pays 5 for time 1 to 3 and B pays 8 for time 2 to 4. Return the best payment and name the chosen job.

payA and payB are the nonnegative payments of two overlapping jobs. Prefer A on a tie and return [payment, name].

**Examples**

\`\`\`text
payA = 5
payB = 8
Output = [8, "B"]
\`\`\`

\`\`\`text
payA = 7
payB = 7
Output = [7, "A"]
\`\`\``,n=[{title:"Choose between overlapping jobs",intuition:"The two positive-paying jobs overlap, so the better individual payment is the entire answer.",approach:"Check overlap before comparing the two payments.",hints:["Can a schedule contain both of these jobs?"],code:`function solve(payA, payB) {
    if (payB > payA) return [payB, "B"];
    return [payA, "A"];
}`,pythonCode:`def solve(payA, payB):
    if payB > payA:
        return [payB, "B"]
    return [payA, "A"]`,englishPseudocode:{javascript:`FUNCTION choose between overlapping jobs
    If job B pays more, return its payment and name
    Otherwise return job A’s payment and name, choosing A on a tie`,python:`FUNCTION choose between overlapping jobs
    If job B pays more, return its payment and name
    Otherwise return job A’s payment and name, choosing A on a tie`},walkthrough:`The jobs overlap from time 2 to 3.
Job A pays 5; B pays 8.
Taking both is illegal.
Return [8, "B"].`,pythonWalkthrough:`The jobs overlap from time 2 to 3.
Job A pays 5; B pays 8.
Taking both is illegal.
Return [8, "B"].`,explanation:"When both jobs use the same time, their payments cannot both be earned.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`payA = 5
payB = 8
Output = [8, "B"]`}],t=[{args:[5,8],want:[8,"B"]},{args:[7,7],want:[7,"A"]}],a={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,a as default,e as descriptionMarkdown,n as solutions};
