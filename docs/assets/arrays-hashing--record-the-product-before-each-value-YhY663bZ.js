const e="For each array position, return the product of all values strictly to its left. Use one for the product of an empty prefix.\n\n**Examples**\n\n```text\nnums = [2, 0, 4]\nOutput = [1, 2, 0]\n```\n\n```text\nnums = []\nOutput = []\n```",t=[{title:"Record the product before each value",intuition:"Writing the running product before including the current value makes each answer depend only on earlier entries.",approach:"Begin with the empty product. Return the recorded products.",hints:["Would recording after multiplication include the current position?"],code:`function solve(nums) {
    const products = [];
    let running = 1;
    for (const value of nums) {
        products.push(running);
        running = running * value;
    }
    return products;
}`,pythonCode:`def solve(nums):
    products = []
    running = 1
    for value in nums:
        products.append(running)
        running = running * value
    return products`,englishPseudocode:{javascript:`FUNCTION record the product before each value
    Begin with the empty product
    For each input value:
        Record the product already seen
        Include this value for the next position
    Return the recorded products`,python:`FUNCTION record the product before each value
    Begin with the empty product
    For each input value:
        Record the product already seen
        Include this value for the next position
    Return the recorded products`},walkthrough:`Start at 1. Record 1 before the 2, then update to 2.
Record 2 before the 0, then update to 0.
Record 0 before the 4. Return [1, 2, 0].`,pythonWalkthrough:`Start at 1. Record 1 before the 2, then update to 2.
Record 2 before the 0, then update to 0.
Record 0 before the 4. Return [1, 2, 0].`,explanation:"A matching pass from the other end supplies the product strictly to the right. Multiplying both sides excludes exactly the current value, even when it is zero.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"Number of values. Space includes the output."},example:`nums = [2, 0, 4]
Output = [1, 2, 0]`}],n=[{args:[[2,0,4]],want:[1,2,0]},{args:[[]],want:[]}],r={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,r as default,e as descriptionMarkdown,t as solutions};
