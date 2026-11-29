const e=`Tokens are a nonnegative integer and each purchase costs a positive integer price. With both values at most 100, return the balance after repeatedly buying while you can afford the price.

**Examples**

\`\`\`text
tokens = 7
price = 3
Output = 1
\`\`\`

\`\`\`text
tokens = 3
price = 3
Output = 0
\`\`\``,n=[{title:"Stop when the remaining tokens cannot pay",intuition:"After paying a fixed positive price, the next decision uses the smaller balance.",approach:"Keep paying the price until the next purchase would exceed the balance.",hints:["Is a balance exactly equal to the price enough for one last purchase?"],code:`function solve(tokens, price) {
    while (tokens >= price) {
        tokens -= price;
    }
    return tokens;
}`,pythonCode:`def solve(tokens, price):
    while tokens >= price:
        tokens -= price
    return tokens`,englishPseudocode:{javascript:`FUNCTION stop when the remaining tokens cannot pay
    While the balance can pay for another purchase:
        Pay its full price
    Return the balance once a purchase is no longer affordable`,python:`FUNCTION stop when the remaining tokens cannot pay
    While the balance can pay for another purchase:
        Pay its full price
    Return the balance once a purchase is no longer affordable`},walkthrough:`Start with 7 tokens and price 3.
Pay once to reach 4. Pay again to reach 1.
One token cannot pay for another purchase. Return 1.`,pythonWalkthrough:`Start with 7 tokens and price 3.
Pay once to reach 4. Pay again to reach 1.
One token cannot pay for another purchase. Return 1.`,explanation:"The final balance is nonnegative and smaller than the price, so it cannot fund another purchase.",timeComplexity:"O(P + 1)",spaceComplexity:"O(1)",variables:{P:"number of purchases made"},example:`tokens = 7
price = 3
Output = 1`}],t=[{args:[7,3],want:1},{args:[3,3],want:0},{args:[2,3],want:2}],a={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,a as default,e as descriptionMarkdown,n as solutions};
