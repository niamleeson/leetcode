const n={434:{pseudocode:{javascript:`FUNCTION count segments(s)
    Return the length of the entries of s split at the pattern for one or more whitespace characters that pass Boolean`,python:`FUNCTION countSegments(s)
    Return the length of s split into words at whitespace`},javascript:{language:"javascript",label:"JavaScript",code:`function countSegments(s) {
    return s.split(/\\s+/).filter(Boolean).length;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},482:{pseudocode:{javascript:`FUNCTION license key formatting(s, k)
    Set n to the length of s
    Set cnt to the remainder of (n minus the length of the result of match on s with every match for “-” if its test succeeds, otherwise an empty list) divided by k if its test succeeds, otherwise k
    Start ans with no collected answers
    For i from 0 up to but excluding n:
        Set c to the entry in s at i
        If c equals “-”:
            Move to the next iteration
        Include c converted to uppercase in ans
        If the value of cnt after decreasing it by one equals 0:
            Set cnt to k
            If i differs from (n minus 1):
                Include “-” in ans
    While the result of at on ans with negative 1 equals “-”:
        Remove the last item from ans
    Return ans joined without a separator`,python:`FUNCTION licenseKeyFormatting(s, k)
    Use n for the number of entries in s
    Set cnt to the remainder when (n minus the number of occurrences of "-" in s) is divided by k or k
    Collect the answers in an initially empty list called ans

    For each c in s, counting i from 0:
        If c equals "-":
            Continue with the next iteration
        Append c in uppercase to ans
        Subtract 1 from cnt
        If cnt equals 0:
            Set cnt to k
            If i differs from n minus 1:
                Append "-" to ans
    Return the result of calling rstrip on ans joined into text using empty text as the separator with "-"`},javascript:{language:"javascript",label:"JavaScript",code:`function licenseKeyFormatting(s, k) {
    const n = s.length;
    let cnt = (n - (s.match(/-/g) || []).length) % k || k;
    const ans = [];
    for (let i = 0; i < n; i++) {
        const c = s[i];
        if (c === '-') {
            continue;
        }
        ans.push(c.toUpperCase());
        if (--cnt === 0) {
            cnt = k;
            if (i !== n - 1) {
                ans.push('-');
            }
        }
    }
    while (ans.at(-1) === '-') {
        ans.pop();
    }
    return ans.join('');
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},520:{pseudocode:{javascript:`FUNCTION detect capital use(word)
    Set cnt to the result of combining entries of the characters of word using the rule taking acc and c and returning acc plus (1 if c equals c converted to uppercase, otherwise 0), starting with 0
    Return whether cnt equals 0 or cnt equals the length of word or (cnt equals 1 and the first entry of word equals the first entry of word converted to uppercase)`,python:`FUNCTION detectCapitalUse(word)
    Use the sum of a sequence of the result of calling isupper on c with no arguments, for each c in word as cnt
    Return cnt equals 0 or cnt equals the length of word or (cnt equals 1 and the result of calling isupper on the first entry in word with no arguments)`},javascript:{language:"javascript",label:"JavaScript",code:`function detectCapitalUse(word) {
    const cnt = word.split('').reduce((acc, c) => acc + (c === c.toUpperCase() ? 1 : 0), 0);
    return cnt === 0 || cnt === word.length || (cnt === 1 && word[0] === word[0].toUpperCase());
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},686:{pseudocode:{javascript:`FUNCTION repeated string match(a, b)
    Set m to the length of a
    Set n to the length of b
    Set ans to n divided by m rounded up
    Set t to a repeated ans times
    For i from 0 up to but excluding 3:
        If t contains b:
            Return ans
        Increase ans by one
        Add a to t
    Return negative 1`,python:`FUNCTION repeatedStringMatch(a, b)
    Set m to the length of a and n to the length of b
    Set ans to the result of calling ceil with n divided by m
    Prepare t with ans slots, each initially holding a

    Repeat 3 times:
        If b is in t joined into text using empty text as the separator:
            Return ans
        Add 1 to ans
        Append a to t
    Return negative 1`},javascript:{language:"javascript",label:"JavaScript",code:`function repeatedStringMatch(a, b) {
    const m = a.length, n = b.length;
    let ans = Math.ceil(n / m);
    let t = a.repeat(ans);
    for (let i = 0; i < 3; i++) {
        if (t.includes(b)) {
            return ans;
        }
        ans++;
        t += a;
    }
    return -1;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},709:{pseudocode:{javascript:`FUNCTION to lower case(s)
    Return s converted to lowercase`,python:`FUNCTION toLowerCase(s)
    Return a list of the character with code the character code of c bitwise OR 32 if the result of calling isupper on c with no arguments, otherwise c, for each c in s joined into text using empty text as the separator`},javascript:{language:"javascript",label:"JavaScript",code:`function toLowerCase(s) {
    return s.toLowerCase();
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},804:{pseudocode:{javascript:`Set codes to a list containing “.-”, “-...”, “-.-.”, “-..”, “.”, “..-.”, “--.”, “....”, “..”, “.---”, “-.-”, “.-..”, “--”, “-.”, “---”, “.--.”, “--.-”, “.-.”, “...”, “-”, “..-”, “...-”, “.--”, “-..-”, “-.--” and “--..”
FUNCTION unique morse representations(words)
    Return the size of a set initialized from a list built by applying rule 1 to each entry of words
        FUNCTION rule 1(word)
            Return a list built in order: for each entry c in the characters of word, include the entry in codes at (the difference between the character code at index 0 in c and the character code at index 0 in “a”) joined without a separator`,python:`FUNCTION uniqueMorseRepresentations(words)
    Set codes to a list containing ".-", "-...", "-.-.", "-..", ".", "..-.", "--.", "....", "..", ".---", "-.-", ".-..", "--", "-.", "---", ".--.", "--.-", ".-.", "...", "-", "..-", "...-", ".--", "-..-", "-.--", and "--.."
    Build a new set for s:
        For each word in words:
            Include a list of codes at (the character code of c minus the character code of "a"), for each c in word joined into text using empty text as the separator once among the distinct results
    Return the length of s`},javascript:{language:"javascript",label:"JavaScript",code:`const codes = [
    '.-',
    '-...',
    '-.-.',
    '-..',
    '.',
    '..-.',
    '--.',
    '....',
    '..',
    '.---',
    '-.-',
    '.-..',
    '--',
    '-.',
    '---',
    '.--.',
    '--.-',
    '.-.',
    '...',
    '-',
    '..-',
    '...-',
    '.--',
    '-..-',
    '-.--',
    '--..',
];
function uniqueMorseRepresentations(words) {
    return new Set(words.map(word => {
        return word
            .split('')
            .map(c => codes[c.charCodeAt(0) - 'a'.charCodeAt(0)])
            .join('');
    })).size;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},811:{pseudocode:{javascript:`FUNCTION subdomain visits(cpdomains)
    Start counts empty to track the counts for individual entries
    For each entry in cpdomains:
        Unpack entry split at “ ” into visits, domain, in order
        Set labels to domain split at “.”
        Scan labels from first to last, using i as the index:
            Set suffix to the portion of labels from i through the end joined with “.” between entries
            Store (the value stored under suffix in counts or zero if unset or empty) plus visits converted to a number under suffix in counts
    Return a list built from counts using the rule taking domain, visits and returning (visits plus “ ”) plus domain`,python:`FUNCTION subdomainVisits(cpdomains)
    Set cnt to an empty frequency map

    For each s in cpdomains:
        Set v to the portion of s stopping before the first index of " " in s converted to an integer

        For each c in s, counting i from 0:
            If c is in " .":
                Add v to cnt at the portion of s starting at i plus 1
    Build a new list for the answer:
        For each s and v in the key and value pairs in cnt:
            Append text formed by joining the text of v, " ", and the text of s to the new list
    Return the completed list`},javascript:{language:"javascript",label:"JavaScript",code:`function subdomainVisits(cpdomains) {
    const counts = new Map();
    for (const entry of cpdomains) {
      const [visits, domain] = entry.split(' ');
      const labels = domain.split('.');
      for (let i = 0; i < labels.length; i++) {
        const suffix = labels.slice(i).join('.');
        counts.set(suffix, (counts.get(suffix) || 0) + Number(visits));
      }
    }
    return Array.from(counts, ([domain, visits]) => visits + ' ' + domain);
  }`,sourceId:"doocs"},adaptedFrom:"Python 3"},819:{pseudocode:{javascript:`FUNCTION most common word(paragraph, banned)
    Set s to the result of to locale lower case on paragraph
    Set map to an empty dictionary
    Set set to a set initialized from banned
    For each word in s split at the pattern for “[^A-z]”:
        If word equals an empty string or set contains word:
            Move to the next iteration
        Count one more occurrence of word in map, starting at zero for a new key
    Return the first entry of the result of combining entries of a list containing all entries of the key and value pairs of map using the rule taking r and v and returning v if the entry in v at 1 is greater than the entry in r at 1, otherwise r, starting with a list containing an empty string and 0`,python:`FUNCTION mostCommonWord(paragraph, banned)
    Use a set of the distinct values in banned as s
    Count each distinct value in the result of calling findall on re with "[a-z]+" and paragraph in lowercase and keep its frequency in p
    Return the next value from a sequence of word, for each word and an unused value in the result of calling most_common on p with no arguments, where word is missing from s`},javascript:{language:"javascript",label:"JavaScript",code:`function mostCommonWord(paragraph, banned) {
    const s = paragraph.toLocaleLowerCase();
    const map = new Map();
    const set = new Set(banned);
    for (const word of s.split(/[^A-z]/)) {
        if (word === '' || set.has(word)) {
            continue;
        }
        map.set(word, (map.get(word) ?? 0) + 1);
    }
    return [...map.entries()].reduce((r, v) => (v[1] > r[1] ? v : r), ['', 0])[0];
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},824:{pseudocode:{javascript:`FUNCTION to goat latin(sentence)
    Return a list built by applying rule 1 to each entry of sentence split at “ ” joined with “ ” between entries
        FUNCTION rule 1(s, i)
            Reserve start str for a value
            If the first entry of s matches the pattern for “[aeiou]”:
                Set start str to s
            Otherwise:
                Set start str to the sum of the portion of s from 1 through the end and the first entry of s
            Return the text formed by joining start str, “ma” and “a” repeated i plus 1 times`,python:`FUNCTION toGoatLatin(sentence)
    Collect the answers in an initially empty list called ans

    For each word in sentence split into words at whitespace, counting i from 0:
        If word in lowercase at 0 is missing from a list containing "a", "e", "i", "o", and "u":
            Set word to the portion of word starting at 1 plus word at 0
        Add "ma" to word
        Add "a" times (i plus 1) to word
        Append word to ans
    Return ans joined into text using " " as the separator`},javascript:{language:"javascript",label:"JavaScript",code:`function toGoatLatin(sentence) {
    return sentence
        .split(' ')
        .map((s, i) => {
        let startStr;
        if (/[aeiou]/i.test(s[0])) {
            startStr = s;
        }
        else {
            startStr = s.slice(1) + s[0];
        }
        return \`\${startStr}ma\${'a'.repeat(i + 1)}\`;
    })
        .join(' ');
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},859:{pseudocode:{javascript:`FUNCTION buddy strings(s, goal)
    Set m to the length of s
    Set n to the length of goal
    If m differs from n:
        Return false
    Set cnt1 to a list with 26 slots filled with 0
    Set cnt2 to a list with 26 slots filled with 0
    Set diff to 0
    For i from 0 up to but excluding n:
        Increase the entry in cnt1 at (the difference between the character code at index i in s and the character code at index 0 in “a”) by one
        Increase the entry in cnt2 at (the difference between the character code at index i in goal and the character code at index 0 in “a”) by one
        If the entry in s at i differs from the entry in goal at i:
            Increase diff by one
    For i from 0 up to but excluding 26:
        If the entry in cnt1 at i differs from the entry in cnt2 at i:
            Return false
    Return diff equals 2 if its test succeeds, otherwise diff equals 0 if its test fails, otherwise the result of some on cnt1 with the rule taking v and returning v is greater than 1`,python:`FUNCTION buddyStrings(s, goal)
    Set m to the length of s and n to the length of goal
    If m differs from n:
        Return false
    Set cnt1 to the frequency of each value in s and cnt2 to the frequency of each value in goal
    If cnt1 differs from cnt2:
        Return false
    Use the sum of a sequence of s at i differs from goal at i, for i from 0 up to but excluding n as diff
    Return diff equals 2 or (diff equals 0 and whether any value in a sequence of v is greater than 1, for each v in the values in cnt1 is true)`},javascript:{language:"javascript",label:"JavaScript",code:`function buddyStrings(s, goal) {
    const m = s.length;
    const n = goal.length;
    if (m != n) {
        return false;
    }
    const cnt1 = new Array(26).fill(0);
    const cnt2 = new Array(26).fill(0);
    let diff = 0;
    for (let i = 0; i < n; ++i) {
        cnt1[s.charCodeAt(i) - 'a'.charCodeAt(0)]++;
        cnt2[goal.charCodeAt(i) - 'a'.charCodeAt(0)]++;
        if (s[i] != goal[i]) {
            ++diff;
        }
    }
    for (let i = 0; i < 26; ++i) {
        if (cnt1[i] != cnt2[i]) {
            return false;
        }
    }
    return diff == 2 || (diff == 0 && cnt1.some(v => v > 1));
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},916:{pseudocode:{javascript:`FUNCTION word subsets(words1, words2)
    Set cnt to a list with 26 slots filled with 0

    For each b in words2:
        Set t to a list with 26 slots filled with 0

        For each c in b:
            Increase the entry in t at (the difference between the character code at index 0 in c and 97) by one

        For i from 0 up to but excluding 26:
            Update the entry in cnt at i only if the entry in t at i is larger

    Start ans with no collected answers

    For each a in words1:
        Set t to a list with 26 slots filled with 0

        For each c in a:
            Increase the entry in t at (the difference between the character code at index 0 in c and 97) by one

        Set ok to true
        For i from 0 up to but excluding 26:
            If the entry in cnt at i is greater than the entry in t at i:
                Set ok to false
                Stop this loop

        If ok:
            Include a in ans

    Return ans`,python:`FUNCTION wordSubsets(words1, words2)
    Set cnt to an empty frequency map

    For each b in words2:
        Count each distinct value in b and keep its frequency in t

        For each c and v in the key and value pairs in t:
            Keep v as cnt at c if it is larger than the current value
    Collect the answers in an initially empty list called ans

    For each a in words1:
        Count each distinct value in a and keep its frequency in t
        If whether every value in a sequence of v is at most t at c, for each c and v in the key and value pairs in cnt is true:
            Append a to ans
    Return ans`}},944:{pseudocode:{javascript:`FUNCTION min deletion size(strs)
    Assign simultaneously: m receives the length of the first entry of strs, n receives the length of strs
    Set ans to 0
    For j from 0 up to but excluding m:
        For i from 1 up to but excluding n:
            If the cell at row i, column j in strs is less than the cell directly above row i, column j in strs:
                Increase ans by one
                Stop this loop
    Return ans`,python:`FUNCTION minDeletionSize(strs)
    Set m to the length of the first entry in strs and n to the length of strs
    Start ans at 0

    For j from 0 up to but excluding m:
        For i from 1 up to but excluding n:
            If the entry for (i, j) in strs is less than the entry for (i minus 1, j) in strs:
                Add 1 to ans
                Exit this loop
    Return ans`},javascript:{language:"javascript",label:"JavaScript",code:`function minDeletionSize(strs) {
    const [m, n] = [strs[0].length, strs.length];
    let ans = 0;
    for (let j = 0; j < m; ++j) {
        for (let i = 1; i < n; ++i) {
            if (strs[i][j] < strs[i - 1][j]) {
                ++ans;
                break;
            }
        }
    }
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1160:{pseudocode:{javascript:`FUNCTION count characters(words, chars)
    FUNCTION idx(c)
        Return the difference between the character code at index 0 in c and the character code at index 0 in “a”
    Set cnt to a list with 26 slots filled with 0
    For each c in chars:
        Increase the entry in cnt at (the result of idx with c) by one
    Set ans to 0
    For each w in words:
        Set wc to a list with 26 slots filled with 0
        Set ok to true
        For each c in w:
            If the value of the entry in wc at (the result of idx with c) after increasing it by one is greater than the entry in cnt at (the result of idx with c):
                Set ok to false
                Stop this loop
        If ok:
            Add the length of w to ans
    Return ans`,python:`FUNCTION countCharacters(words, chars)
    Count each distinct value in chars and keep its frequency in cnt
    Start ans at 0

    For each word in words:
        Count each distinct value in word and keep its frequency in wc
        If whether every value in a sequence of cnt at c is at least v, for each c and v in the key and value pairs in wc is true:
            Add the length of word to ans
    Return ans`},javascript:{language:"javascript",label:"JavaScript",code:`function countCharacters(words, chars) {
    const idx = (c) => c.charCodeAt(0) - 'a'.charCodeAt(0);
    const cnt = new Array(26).fill(0);
    for (const c of chars) {
        cnt[idx(c)]++;
    }
    let ans = 0;
    for (const w of words) {
        const wc = new Array(26).fill(0);
        let ok = true;
        for (const c of w) {
            if (++wc[idx(c)] > cnt[idx(c)]) {
                ok = false;
                break;
            }
        }
        if (ok) {
            ans += w.length;
        }
    }
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1189:{pseudocode:{javascript:`FUNCTION max number of balloons(text)
    Set cnt to a list with 26 slots filled with 0
    For each c in text:
        Increase the entry in cnt at (the difference between the character code at index 0 in c and 97) by one
    Return the minimum of the first entry of cnt, the entry in cnt at 1, the entry in cnt at 11 shifted right by 1, the entry in cnt at 14 shifted right by 1 and the entry in cnt at 13`,python:`FUNCTION maxNumberOfBalloons(text)
    Count each distinct value in text and keep its frequency in cnt
    Set cnt at "o" to cnt at "o" shifted right by 1
    Set cnt at "l" to cnt at "l" shifted right by 1
    Return the smallest value in a sequence of cnt at c, for each c in "balon"`},javascript:{language:"javascript",label:"JavaScript",code:`function maxNumberOfBalloons(text) {
    const cnt = new Array(26).fill(0);
    for (const c of text) {
        cnt[c.charCodeAt(0) - 97]++;
    }
    return Math.min(cnt[0], cnt[1], cnt[11] >> 1, cnt[14] >> 1, cnt[13]);
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1408:{pseudocode:{javascript:`FUNCTION string matching(words)
    Start ans with no collected answers
    Set n to the length of words
    For i from 0 up to but excluding n:
        For j from 0 up to but excluding n:
            If the entry in words at j contains the entry in words at i and i differs from j:
                Include the entry in words at i in ans
                Stop this loop
    Return ans`,python:`FUNCTION stringMatching(words)
    Collect the answers in an initially empty list called ans

    For each s in words, counting i from 0:
        If whether any value in a sequence of i differs from j and s is in t, for each t in words, counting j from 0 is true:
            Append s to ans
    Return ans`},javascript:{language:"javascript",label:"JavaScript",code:`function stringMatching(words) {
    const ans = [];
    const n = words.length;
    for (let i = 0; i < n; ++i) {
        for (let j = 0; j < n; ++j) {
            if (words[j].includes(words[i]) && i !== j) {
                ans.push(words[i]);
                break;
            }
        }
    }
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1446:{pseudocode:{javascript:`FUNCTION max power(s)
    Set ans to 1
    Set t to 1
    For i from 1 up to but excluding the length of s:
        If the entry in s at i equals the entry just before position i in s:
            Update ans only if the value of t after increasing it by one is larger
        Otherwise:
            Set t to 1
    Return ans`,python:`FUNCTION maxPower(s)
    Set ans and t to 1

    For each a and b in the result of calling pairwise with s:
        If a equals b:
            Add 1 to t
            Keep t as ans if it is larger than the current value
        Otherwise:
            Start t at 1
    Return ans`},javascript:{language:"javascript",label:"JavaScript",code:`function maxPower(s) {
    let ans = 1;
    let t = 1;
    for (let i = 1; i < s.length; ++i) {
        if (s[i] === s[i - 1]) {
            ans = Math.max(ans, ++t);
        }
        else {
            t = 1;
        }
    }
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1455:{pseudocode:{javascript:`FUNCTION is prefix of word(sentence, search word)
    Set ss to sentence split at the pattern for “\\s”
    Set n to the length of ss
    For i from 0 up to but excluding n:
        If the entry in ss at i starts with search word:
            Return i plus 1
    Return negative 1`,python:`FUNCTION isPrefixOfWord(sentence, search word)
    For each s in sentence split into words at whitespace, counting i from 1:
        If the result of calling startswith on s with search word:
            Return i
    Return negative 1`},javascript:{language:"javascript",label:"JavaScript",code:`function isPrefixOfWord(sentence, searchWord) {
    const ss = sentence.split(/\\s/);
    const n = ss.length;
    for (let i = 0; i < n; i++) {
        if (ss[i].startsWith(searchWord)) {
            return i + 1;
        }
    }
    return -1;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1662:{pseudocode:{javascript:`FUNCTION array strings are equal(word1, word2)
    Return whether word1 joined without a separator equals word2 joined without a separator`,python:`FUNCTION arrayStringsAreEqual(word1, word2)
    Return word1 joined into text using empty text as the separator equals word2 joined into text using empty text as the separator`},javascript:{language:"javascript",label:"JavaScript",code:`function arrayStringsAreEqual(word1, word2) {
    return word1.join('') === word2.join('');
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1678:{pseudocode:{javascript:`FUNCTION interpret(command)
    Return command with every match for “\\(\\)” replaced by “o” with every match for “\\(al\\)” replaced by “al”`,python:`FUNCTION interpret(command)
    Return command with every "()" replaced by "o" with every "(al)" replaced by "al"`},javascript:{language:"javascript",label:"JavaScript",code:`function interpret(command) {
    return command.replace(/\\(\\)/g, 'o').replace(/\\(al\\)/g, 'al');
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1758:{pseudocode:{javascript:`FUNCTION min operations(s)
    Set cnt to 0
    Set n to the length of s
    For i from 0 up to but excluding n:
        If the entry in s at i differs from the entry in “01” at (i bitwise AND 1):
            Increase cnt by one
    Return the smaller of cnt and n minus cnt`,python:`FUNCTION minOperations(s)
    Use the sum of a sequence of c differs from "01" at (the last binary digit of i), for each c in s, counting i from 0 as cnt
    Return the lesser of cnt and (the length of s minus cnt)`},javascript:{language:"javascript",label:"JavaScript",code:`function minOperations(s) {
    let cnt = 0;
    const n = s.length;
    for (let i = 0; i < n; ++i) {
        if (s[i] !== '01'[i & 1]) {
            ++cnt;
        }
    }
    return Math.min(cnt, n - cnt);
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1790:{pseudocode:{javascript:`FUNCTION are almost equal(s1, s2)
    Reserve c1 for a value
    Reserve c2 for a value
    Set cnt to 0
    Scan s1 from first to last, using i as the index:
        Set a to the result of char at on s1 with i
        Set b to the result of char at on s2 with i
        If a differs from b:
            If the value of cnt after increasing it by one is greater than 2 or (cnt equals 2 and (a differs from c2 or b differs from c1)):
                Return false
            Set c1 to a
            Set c2 to b
    Return whether cnt differs from 1`,python:`FUNCTION areAlmostEqual(s1, s2)
    Start cnt at 0
    Set c1 and c2 to no value

    For each a and b in the corresponding entries of s1 and s2 in parallel:
        If a differs from b:
            Add 1 to cnt
            If cnt is greater than 2 or (cnt equals 2 and (a differs from c2 or b differs from c1)):
                Return false
            Set c1 to a and c2 to b
    Return cnt differs from 1`},javascript:{language:"javascript",label:"JavaScript",code:`function areAlmostEqual(s1, s2) {
    let c1, c2;
    let cnt = 0;
    for (let i = 0; i < s1.length; ++i) {
        const a = s1.charAt(i);
        const b = s2.charAt(i);
        if (a != b) {
            if (++cnt > 2 || (cnt == 2 && (a != c2 || b != c1))) {
                return false;
            }
            c1 = a;
            c2 = b;
        }
    }
    return cnt != 1;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1816:{pseudocode:{javascript:`FUNCTION truncate sentence(s, k)
    Return the portion of s split at “ ” from 0 up to but excluding k joined with “ ” between entries`,python:`FUNCTION truncateSentence(s, k)
    Return the portion of s split into words at whitespace stopping before k joined into text using " " as the separator`},javascript:{language:"javascript",label:"JavaScript",code:`function truncateSentence(s, k) {
    return s.split(' ').slice(0, k).join(' ');
  }`,sourceId:"doocs"},adaptedFrom:"Python 3"},1859:{pseudocode:{javascript:`FUNCTION sort sentence(s)
    Set ws to s split at “ ”
    Set ans to a list with one entry per element of ws
    For each w in ws:
        Set the entry in ans at (the difference between the character code at index the last index of w in w and the character code at index 0 in “1”) to the portion of w from 0 up to but excluding negative 1
    Return ans joined with “ ” between entries`,python:`FUNCTION sortSentence(s)
    Set ws to s split into words at whitespace
    Prepare ans with the length of ws slots, each initially holding no value

    For each w in ws:
        Set ans at (the last item in w converted to an integer minus 1) to the portion of w stopping before negative 1
    Return ans joined into text using " " as the separator`}},1910:{pseudocode:{javascript:`FUNCTION remove occurrences(s, part)
    While s contains part:
        Set s to s with part replaced by an empty string
    Return s`,python:`FUNCTION removeOccurrences(s, part)
    While part is in s:
        Set s to the result of calling replace on s with part, empty text, and 1
    Return s`},javascript:{language:"javascript",label:"JavaScript",code:`function removeOccurrences(s, part) {
    while (s.includes(part)) {
        s = s.replace(part, '');
    }
    return s;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1967:{pseudocode:{javascript:`FUNCTION num of strings(patterns, word)
    Return the number of entries p in patterns for which word contains p`,python:`FUNCTION numOfStrings(patterns, word)
    Return the sum of a sequence of p is in word, for each p in patterns`},javascript:{language:"javascript",label:"JavaScript",code:`function numOfStrings(patterns, word) {
    return patterns.filter(p => word.includes(p)).length;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},2185:{pseudocode:{javascript:`FUNCTION prefix count(words, pref)
    Return the result of combining entries of words using the rule taking r and s and returning the result of assigning r the value r plus (1 if s starts with pref, otherwise 0), starting with 0`,python:`FUNCTION prefixCount(words, pref)
    Return the sum of a sequence of the result of calling startswith on w with pref, for each w in words`},javascript:{language:"javascript",label:"JavaScript",code:`function prefixCount(words, pref) {
    return words.reduce((r, s) => (r += s.startsWith(pref) ? 1 : 0), 0);
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},2264:{pseudocode:{javascript:`FUNCTION largest good integer(num)
    For i from 9 down through 0:
        Set s to i converted to text repeated 3 times
        If num contains s:
            Return s
    Return an empty string`,python:`FUNCTION largestGoodInteger(num)
    For i from 9 down through 0:
        If the value i as text times 3, also saved as s is in num:
            Return s
    Return empty text`},javascript:{language:"javascript",label:"JavaScript",code:`function largestGoodInteger(num) {
    for (let i = 9; i >= 0; i--) {
        const s = String(i).repeat(3);
        if (num.includes(s)) {
            return s;
        }
    }
    return '';
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},2678:{pseudocode:{javascript:`FUNCTION count seniors(details)
    Return the number of entries x in details for which the numeric value of the portion of x from 11 up to but excluding 13 is greater than 60`,python:`FUNCTION countSeniors(details)
    Return the sum of a sequence of the portion of x starting at 11 stopping before 13 converted to an integer is greater than 60, for each x in details`},javascript:{language:"javascript",label:"JavaScript",code:`function countSeniors(details) {
    return details.filter(x => +x.slice(11, 13) > 60).length;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},2914:{pseudocode:{javascript:`FUNCTION min changes(s)
    Set ans to 0
    Set i to 1
    While i is less than the length of s, setting i to i plus 2 after each pass:
        If the entry in s at i differs from the entry just before position i in s:
            Increase ans by one
    Return ans`,python:`FUNCTION minChanges(s)
    Return the sum of a sequence of s at i differs from the entry before position i in s, for i from 1 toward the length of s (exclusive), stepping by 2`}}};export{n as default};
