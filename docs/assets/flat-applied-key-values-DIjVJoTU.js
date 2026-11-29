const e='Each command is [key, value] to store an integer or [key] to read it. A write replaces the previous value for that key. Return every read in order, using null for a missing key. Keys are nonempty strings.\n\n**Examples**\n\n```text\ncommands = [["a", 3], ["a", 0], ["a"], ["b"]]\nOutput = [0, null]\n```\n\n```text\ncommands = []\nOutput = []\n```',n=[{title:"Remember and retrieve named values",intuition:"The last write to a key determines what its next read should see.",approach:"Begin with an empty store and an empty list of readings. For each command: On a write, save the new value under its key. On a read, record the latest value under that key or a missing marker. Return the readings.",hints:["The last write to a key determines what its next read should see."],code:`function solve(commands) {
    const saved = new Map();
    const out = [];
    for (const cmd of commands) {
        const [key, value] = cmd;
        if (cmd.length === 2) saved.set(key, value);
        else out.push(saved.get(key) ?? null);
    }
    return out;
}`,pythonCode:`def solve(commands):
    saved = {}
    out = []
    for cmd in commands:
        key = cmd[0]
        if len(cmd) == 2:
            saved[key] = cmd[1]
        else:
            out.append(saved.get(key))
    return out`,englishPseudocode:{javascript:`FUNCTION Remember and retrieve named values
    Begin with an empty store and an empty list of readings.
    For each command:
        On a write, save the new value under its key.
        On a read, record the latest value under that key or a missing marker.
    Return the readings.`,python:`FUNCTION Remember and retrieve named values
    Begin with an empty store and an empty list of readings.
    For each command:
        On a write, save the new value under its key.
        On a read, record the latest value under that key or a missing marker.
    Return the readings.`},walkthrough:`1. Writing a=3 then a=0 replaces 3.
2. Reading a yields 0. Reading the untouched b yields null.`,pythonWalkthrough:`1. Writing a=3 then a=0 replaces 3.
2. Reading a yields 0. Reading the untouched b yields null.`,explanation:"Each stored entry summarizes all earlier writes for one key. Reads leave that entry intact.",timeComplexity:"O(N) expected",spaceComplexity:"O(N)",variables:{N:"number of commands"},example:`commands = [["a", 3], ["a", 0], ["a"], ["b"]]
Output = [0, null]`}],a=[{args:[[["a",3],["a",0],["a"],["b"]]],want:[0,null]},{args:[[]],want:[]},{args:[[["b",-1],["a",-2],["a",0],["b",-1],["a",0],["b"],["b",0],["b",2],["a"]]],want:[-1,0]},{args:[[["a",0],["a",1],["b",-1],["a",-2],["b"],["b"],["b",-1],["b",-2],["a"]]],want:[-1,-1,-2]}],t={descriptionMarkdown:e,solutions:n,cases:a};export{a as cases,t as default,e as descriptionMarkdown,n as solutions};
