const a=`Rows already arrive by department and descending salary. Given previous department, salary and rank plus the current department and salary, return the current dense rank. A null previous department marks the first row.

**Examples**

~~~text
prevDept = "A"
prevSalary = 90
prevRank = 2
dept = "A"
salary = 90
Output = 2
~~~

~~~text
prevDept = "A"
prevSalary = 90
prevRank = 2
dept = "A"
salary = 80
Output = 3
~~~`,e=[{args:["A",90,2,"A",90],want:2},{args:["A",90,2,"A",80],want:3},{args:["A",80,3,"B",70],want:1},{args:[null,null,0,"A",90],want:1}],n=[{title:"Advance a salary rank within one department",intuition:"Start counting again for each department. Equal salaries share one rank and the next different salary advances by exactly one.",approach:`If the department changed, start at rank one
If the salary ties, retain the previous rank
Otherwise advance one distinct salary rank`,hints:["Should rank two or three follow two tied first-place salaries?"],code:`function solve(prevDept, prevSalary, prevRank, dept, salary) {
    if (dept !== prevDept) return 1;
    if (salary === prevSalary) return prevRank;
    return prevRank + 1;
}`,pythonCode:`def solve(prevDept, prevSalary, prevRank, dept, salary):
    if dept != prevDept:
        return 1
    if salary == prevSalary:
        return prevRank
    return prevRank + 1`,englishPseudocode:{javascript:`FUNCTION advance a salary rank within one department
    If the department changed, start at rank one
    If the salary ties, retain the previous rank
    Otherwise advance one distinct salary rank`,python:`FUNCTION advance a salary rank within one department
    If the department changed, start at rank one
    If the salary ties, retain the previous rank
    Otherwise advance one distinct salary rank`},walkthrough:"Both rows belong to A. The prior salary of ninety had rank two; the current salary is also ninety. Keep rank two, so both people qualify for the same distinct-salary cutoff.",pythonWalkthrough:"Both rows belong to A. The prior salary of ninety had rank two; the current salary is also ninety. Keep rank two, so both people qualify for the same distinct-salary cutoff.",explanation:"Start counting again for each department. Equal salaries share one rank and the next different salary advances by exactly one. Both rows belong to A. The prior salary of ninety had rank two; the current salary is also ninety. Keep rank two, so both people qualify for the same distinct-salary cutoff.",example:`prevDept = "A"
prevSalary = 90
prevRank = 2
dept = "A"
salary = 90
Output = 2`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{}}],t={descriptionMarkdown:a,cases:e,solutions:n};export{e as cases,t as default,a as descriptionMarkdown,n as solutions};
