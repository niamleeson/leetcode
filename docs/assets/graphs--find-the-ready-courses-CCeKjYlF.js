const e="Incoming prerequisite counts are supplied in course-number order. Return all course numbers whose count is zero in ascending order.\n\n**Examples**\n\n```text\nincoming = [0, 2, 0, 1]\nOutput = [0, 2]\n```\n\n```text\nincoming = [1, 1]\nOutput = []\n```",n=[{title:"Find the ready courses",intuition:"Zero remaining prerequisites means a course can be scheduled immediately.",approach:"Use each count’s position as its course number and save positions with zero count.",hints:["Which count represents a task you can do now?"],code:`function solve(incoming) {
    const ready = [];
    for (let i = 0; i < incoming.length; i++) {
        if (incoming[i] === 0) ready.push(i);
    }
    return ready;
}`,pythonCode:`def solve(incoming):
    return [i for i, count in enumerate(incoming) if count == 0]`,englishPseudocode:{javascript:`FUNCTION find the ready courses
    Inspect each course in number order
        Add it to the ready list when it has no remaining prerequisites
    Return the ready courses`,python:`FUNCTION find the ready courses
    Inspect each course in number order
        Add it to the ready list when it has no remaining prerequisites
    Return the ready courses`},walkthrough:`Counts [0,2,0,1].
Courses 0 and 2 have no remaining prerequisites.
Return [0,2].`,pythonWalkthrough:`Counts [0,2,0,1].
Courses 0 and 2 have no remaining prerequisites.
Return [0,2].`,explanation:"In a prerequisite graph, this count is the indegree of the course.",timeComplexity:"O(V)",spaceComplexity:"O(V)",variables:{V:"number of courses"},example:`incoming = [0, 2, 0, 1]
Output = [0, 2]`}],i=[{args:[[0,2,0,1]],want:[0,2]},{args:[[1,1]],want:[]}],t={descriptionMarkdown:e,solutions:n,cases:i};export{i as cases,t as default,e as descriptionMarkdown,n as solutions};
