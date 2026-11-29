const e="Given a stack of at least two numeric values, newest last, apply one reverse-Polish subtraction token. Return the updated stack.\n\n**Examples**\n\n```text\nvalues = [8, 5, 2]\nOutput = [8, 3]\n```\n\n```text\nvalues = [1, 6]\nOutput = [-5]\n```",t=[{title:"Apply one subtraction token",intuition:"A binary operator consumes the two most recently completed expressions. The first one popped belongs on the right of subtraction.",approach:"Remove the newest value as the right operand. Push the result and return the stack.",hints:["Subtraction makes operand order visible. Which value was pushed last?"],code:`function solve(values) {
    const right = values.pop();
    const left = values.pop();
    values.push(left - right);
    return values;
}`,pythonCode:`def solve(values):
    right = values.pop()
    left = values.pop()
    values.append(left - right)
    return values`,englishPseudocode:{javascript:`FUNCTION apply one subtraction token
    Remove the newest value as the right operand
    Remove the next value as the left operand
    Subtract right from left
    Push the result and return the stack`,python:`FUNCTION apply one subtraction token
    Remove the newest value as the right operand
    Remove the next value as the left operand
    Subtract right from left
    Push the result and return the stack`},walkthrough:`The stack [8, 5, 2] yields right operand 2 first, then left operand 5.
Compute 5 minus 2, giving 3.
Place 3 after the untouched 8. Return [8, 3].`,pythonWalkthrough:`The stack [8, 5, 2] yields right operand 2 first, then left operand 5.
Compute 5 minus 2, giving 3.
Place 3 after the untouched 8. Return [8, 3].`,explanation:"Pushing the combined result makes it available as a single operand in a larger expression.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`values = [8, 5, 2]
Output = [8, 3]`}],n=[{args:[[8,5,2]],want:[8,3]},{args:[[1,6]],want:[-5]}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
