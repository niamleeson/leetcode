const t="Repeat the divisibility check for all three factors, excluding the current item itself. Return [1, 1, 0].\n\n**Examples**\n\n```text\nfactors = [2, 3, 6]\nOutput = [1, 1, 0]\n```\n\n```text\nfactors = [2, 2, 4]\nOutput = [2, 2, 0]\n```\n\n```text\nfactors = []\nOutput = []\n```",e=[{title:"Derive every type’s reward count",intuition:"Each type has its own set of other divisible factors. Count qualifying indices rather than distinct numeric values so equal factors at different indices are handled correctly.",approach:"Repeat the one-factor lookup independently for every type.",hints:["When does a type’s counter need to start at zero again?"],code:`function solve(factors) {
    const counts = [];
    for (let i = 0; i < factors.length; i++) {
        let gifts = 0;
        for (let j = 0; j < factors.length; j++) {
            if (i !== j && factors[j] % factors[i] === 0) {
                gifts += 1;
            }
        }
        counts.push(gifts);
    }
    return counts;
}`,pythonCode:`def solve(factors):
    counts = []
    for i in range(len(factors)):
        gifts = 0
        for j in range(len(factors)):
            if i != j and factors[j] % factors[i] == 0:
                gifts += 1
        counts.append(gifts)
    return counts`,englishPseudocode:{javascript:`FUNCTION derive every type’s reward count
    For each type, reset its gift count to zero
        Visit every other index
            If the current type’s factor divides the other factor, count that gift
        Save the finished count in type order
    Return all counts`,python:`FUNCTION derive every type’s reward count
    For each type, reset its gift count to zero
        Visit every other index
            If the current type’s factor divides the other factor, count that gift
        Save the finished count in type order
    Return all counts`},walkthrough:`For factors [2, 3, 6], at index 0 skip itself, reject 3, and count 6. Save 1.
At index 1 reject 2, skip itself, and count 6. Save 1.
At index 2 neither 2 nor 3 is divisible by 6. Skip itself and save 0.
Return [1, 1, 0].`,pythonWalkthrough:`For factors [2, 3, 6], at index 0 skip itself, reject 3, and count 6. Save 1.
At index 1 reject 2, skip itself, and count 6. Save 1.
At index 2 neither 2 nor 3 is divisible by 6. Skip itself and save 0.
Return [1, 1, 0].`,explanation:"The count for a factor describes only purchases of that particular type.",timeComplexity:"O(N² + 1)",spaceComplexity:"O(N + 1)",variables:{N:"Number of positive item factors. Space includes the list of counts."},example:`factors = [2, 3, 6]
Output = [1, 1, 0]`}],n=[{args:[[2,3,6]],want:[1,1,0]},{args:[[2,2,4]],want:[2,2,0]},{args:[[]],want:[]}],i={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,i as default,t as descriptionMarkdown,e as solutions};
