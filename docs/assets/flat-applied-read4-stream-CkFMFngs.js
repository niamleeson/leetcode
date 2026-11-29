const e=`A local read4 callback returns the next four ASCII characters, or fewer at end of input. Implement consecutive read requests using this callback. Each request returns at most its requested nonnegative number of characters. Keep unused fetched characters for the next request. Return the list of deliveries.

**Examples**

\`\`\`text
text = "abcdef"
requests = [2, 3, 4]
Output = ["ab", "cde", "f"]
\`\`\`

\`\`\`text
text = ""
requests = [0, 2]
Output = ["", ""]
\`\`\``,n=[{title:"Refill a four-character buffer across calls",intuition:"Fetching a block and delivering a requested character are separate events.",approach:"Provide a local judge that gives the next four characters on each call. Keep one shared block and the next unread position. For each request: Until enough characters have been delivered: Refill only when the current block is exhausted. Stop if the source is empty. Deliver the next unread character and advance the position. Save the delivery, leaving any spare characters for later. Return all deliveries.",hints:["Fetching a block and delivering a requested character are separate events."],code:`function solve(text, requests) {
    let source = 0;
    function read4() {
        const block = text.slice(source, source + 4);
        source += block.length;
        return block;
    }
    let block = "";
    let pos = 0;
    const out = [];
    for (const count of requests) {
        const chars = [];
        while (chars.length < count) {
            if (pos === block.length) {
                block = read4();
                pos = 0;
                if (!block.length) break;
            }
            chars.push(block[pos++]);
        }
        out.push(chars.join(""));
    }
    return out;
}`,pythonCode:`def solve(text, requests):
    source = 0
    def read4():
        nonlocal source
        block = text[source:source + 4]
        source += len(block)
        return block
    block = ""
    pos = 0
    out = []
    for count in requests:
        chars = []
        while len(chars) < count:
            if pos == len(block):
                block = read4()
                pos = 0
                if not block:
                    break
            chars.append(block[pos])
            pos += 1
        out.append("".join(chars))
    return out`,englishPseudocode:{javascript:`FUNCTION Refill a four-character buffer across calls
    Provide a local judge that gives the next four characters on each call.
    Keep one shared block and the next unread position.
    For each request:
        Until enough characters have been delivered:
            Refill only when the current block is exhausted. Stop if the source is empty.
            Deliver the next unread character and advance the position.
        Save the delivery, leaving any spare characters for later.
    Return all deliveries.`,python:`FUNCTION Refill a four-character buffer across calls
    Provide a local judge that gives the next four characters on each call.
    Keep one shared block and the next unread position.
    For each request:
        Until enough characters have been delivered:
            Refill only when the current block is exhausted. Stop if the source is empty.
            Deliver the next unread character and advance the position.
        Save the delivery, leaving any spare characters for later.
    Return all deliveries.`},walkthrough:`1. Request 2 fetches abcd and delivers ab. Keep cd.
2. Request 3 delivers cd, fetches ef and delivers e. Keep f.
3. Request 4 delivers f, then hits the end. Return ["ab","cde","f"].`,pythonWalkthrough:`1. Request 2 fetches abcd and delivers ab. Keep cd.
2. Request 3 delivers cd, fetches ef and delivers e. Keep f.
3. Request 4 delivers f, then hits the end. Return ["ab","cde","f"].`,explanation:"Only read4 advances the source and only delivery advances the position within the block. The two cursors together ensure every character is delivered once, in order.",timeComplexity:"O(C + R)",spaceComplexity:"O(C + R) including output",variables:{C:"number of characters delivered",R:"number of requests"},example:`text = "abcdef"
requests = [2, 3, 4]
Output = ["ab", "cde", "f"]`}],t=[{args:["abcdef",[2,3,4]],want:["ab","cde","f"]},{args:["",[0,2]],want:["",""]},{args:["",[3,4,5,0]],want:["","","",""]},{args:["a",[3,4,4,2,3,4,4]],want:["a","","","","","",""]}],r={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,r as default,e as descriptionMarkdown,n as solutions};
