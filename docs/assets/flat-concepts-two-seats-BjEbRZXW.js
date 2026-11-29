const e=`The final choice is uniformly random from a list of distinct seat labels containing own. Return the probability that the chosen seat is own. There is at least one label.

**Examples**

\`\`\`text
seats = ["A", "Z"]
own = "Z"
Output = 0.5
\`\`\`

\`\`\`text
seats = ["A"]
own = "A"
Output = 1
\`\`\``,a=[{title:"Count two equally likely final seats",intuition:"Exactly one of the equally likely final choices is the desired seat.",hints:["How many of the two or three possible choices are favorable?"],approach:"Count the single favorable choice among equally likely seats.",code:`function solve(seats, own) {
    return 1 / seats.length;
}`,pythonCode:`def solve(seats, own):
    return 1 / len(seats)`,walkthrough:"With final choices A and Z, and own seat Z, there are two equally likely choices and one success. Return 0.5.",pythonWalkthrough:"With final choices A and Z, and own seat Z, there are two equally likely choices and one success. Return 0.5.",explanation:"Each available seat has the same chance of being picked.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},englishPseudocode:{javascript:`FUNCTION count two equally likely final seats
    Count all equally likely final choices
    Use one favorable choice for the passenger’s seat
    Return its share of all choices`,python:`FUNCTION count two equally likely final seats
    Count all equally likely final choices
    Use one favorable choice for the passenger’s seat
    Return its share of all choices`},example:`seats = ["A", "Z"]
own = "Z"
Output = 0.5`}],n=[{args:[["A","Z"],"Z"],want:.5},{args:[["A"],"A"],want:1},{args:[["A","B","C","D"],"B"],want:.25}],t={descriptionMarkdown:e,solutions:a,cases:n};export{n as cases,t as default,e as descriptionMarkdown,a as solutions};
