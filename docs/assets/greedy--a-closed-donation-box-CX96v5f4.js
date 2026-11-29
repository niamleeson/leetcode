const t="A hallway has a nonempty list of integer donation amounts. You may collect one consecutive stretch; today you may also collect nothing. Return the highest total you can take.\n\n**Examples**\n\n```text\namounts = [-3, 5, -2, 4]\nOutput = 7\n```\n\n```text\namounts = [-5, -2]\nOutput = 0\n```\n\n```text\namounts = [0]\nOutput = 0\n```",e=[{title:"A closed donation box",intuition:"The empty choice earns zero. A stretch with negative total can be abandoned before the next box.",approach:"After each box, compare continuing with starting empty. Keep the best total seen at any box.",hints:["What should a hallway containing only losses pay?"],code:`function solve(amounts) {
    let ending = 0;
    let best = 0;
    for (const amount of amounts) {
        ending = Math.max(0, ending + amount);
        best = Math.max(best, ending);
    }
    return best;
}`,pythonCode:`def solve(amounts):
    ending = 0
    best = 0
    for amount in amounts:
        ending = max(0, ending + amount)
        best = max(best, ending)
    return best`,englishPseudocode:{javascript:`FUNCTION A closed donation box
    Begin with the empty choice worth zero.
    For each box:
        Keep the greater of an empty choice and the running total with this box.
        Record the best total seen at any stopping point.
    Return the best total.`,python:`FUNCTION A closed donation box
    Begin with the empty choice worth zero.
    For each box:
        Keep the greater of an empty choice and the running total with this box.
        Record the best total seen at any stopping point.
    Return the best total.`},walkthrough:`For [−3, 5, −2, 4], the first box would give −3, so keep 0.
Box 5 raises the ending total and best to 5. Box −2 lowers the ending to 3 while best stays 5.
Box 4 raises the ending to 7. Return 7.`,pythonWalkthrough:`For [−3, 5, −2, 4], the first box would give −3, so keep 0.
Box 5 raises the ending total and best to 5. Box −2 lowers the ending to 3 while best stays 5.
Box 4 raises the ending to 7. Return 7.`,explanation:"Only the best ending total can help the next box. Allowing the empty stretch changes the lower bound and the all-negative case.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"Number of boxes."},example:`amounts = [-3, 5, -2, 4]
Output = 7`}],n=[{args:[[-3,5,-2,4]],want:7},{args:[[-5,-2]],want:0},{args:[[0]],want:0}],o={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,o as default,t as descriptionMarkdown,e as solutions};
