const e='A numeric string records that integer score. C removes the most recent score and + records the sum of the two latest surviving scores. Commands always have enough scores available. Return the total of the surviving scores.\n\n**Examples**\n\n```text\ncommands = ["2", "5", "+", "C", "-1"]\nOutput = 6\n```\n\n```text\ncommands = []\nOutput = 0\n```',n=[{title:"Replay a scorecard with undo and combine",intuition:"The top of the score stack holds exactly the history the next command may use.",approach:"Keep the surviving scores in recording order. For each command: On a cancellation remove the latest score. On a combination append the sum of the last two. Otherwise append the supplied number. Add the surviving scores and return their total.",hints:["The top of the score stack holds exactly the history the next command may use."],code:`function solve(commands) {
    const scores = [];
    for (const cmd of commands) {
        if (cmd === "C") scores.pop();
        else if (cmd === "+") scores.push(scores.at(-1) + scores.at(-2));
        else scores.push(Number(cmd));
    }
    return scores.reduce((sum, score) => sum + score, 0);
}`,pythonCode:`def solve(commands):
    scores = []
    for cmd in commands:
        if cmd == "C":
            scores.pop()
        elif cmd == "+":
            scores.append(scores[-1] + scores[-2])
        else:
            scores.append(int(cmd))
    return sum(scores)`,englishPseudocode:{javascript:`FUNCTION Replay a scorecard with undo and combine
    Keep the surviving scores in recording order.
    For each command:
        On a cancellation remove the latest score.
        On a combination append the sum of the last two.
        Otherwise append the supplied number.
    Add the surviving scores and return their total.`,python:`FUNCTION Replay a scorecard with undo and combine
    Keep the surviving scores in recording order.
    For each command:
        On a cancellation remove the latest score.
        On a combination append the sum of the last two.
        Otherwise append the supplied number.
    Add the surviving scores and return their total.`},walkthrough:`1. Recording 2 and 5 leaves [2,5]. Combining appends 7.
2. Cancel the 7 and record −1. The surviving scores are [2,5,-1].
3. Their sum is 6.`,pythonWalkthrough:`1. Recording 2 and 5 leaves [2,5]. Combining appends 7.
2. Cancel the 7 and record −1. The surviving scores are [2,5,-1].
3. Their sum is 6.`,explanation:"Undo removes the same score a later combine would have read. Keeping only the surviving scores makes the stack reflect the rule after each command.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"number of commands"},example:`commands = ["2", "5", "+", "C", "-1"]
Output = 6`}],s=[{args:[["2","5","+","C","-1"]],want:6},{args:[[]],want:0},{args:[["2","0","+","+","C","C","+","-2","C","+"]],want:6},{args:[["1","0","C","C","1","C","0","3","+","+"]],want:12}],o={descriptionMarkdown:e,solutions:n,cases:s};export{s as cases,o as default,e as descriptionMarkdown,n as solutions};
