# Script gate: pp-25cr-loop (2027-01-01)

## Loop map
- Q|₹25 crore... tumhari ₹20,000 salary se? Possible hai?
- A+Q|Hai. Par ek shart pe... jo 90% log tod dete hain.
- Q|₹3,000 ki SIP, 40 saal. Kitna banega?
- A+Q|₹25 crore? Nahi... sirf ₹3.6 crore.
- Q|Toh baaki ke ₹21 crore, kahan se aaye? Wahi shart.
- A|Har saal SIP 15% badhao. Bas. ₹3.6 crore ban jaata hai ₹25 crore.
- Q|Par kya ye asli ₹25 crore hai? Nahi.
- A|Mehngai ke baad, aaj ke sirf ₹2.4 crore.
- CTA|₹25 crore wala poora chart chahiye? Comment karo CHART.

## ig-reel hookscore (line 1)
```
                4 concrete marker(s): 25, 20,000, Possible, salary
  STAKES        #####...................  20.0
                0 tension marker(s) - nothing is at stake in this line
  FRONTLOAD     ######################## 100.0
                payload at word 1
  ADDRESS       ########................  35.0
                third person, nobody in the room
--------------------------------------------------------------
  HOOK SCORE    ############............  50.6   OK

  Weakest property: STAKES. Fix that one and re-run.

```

## hookgate
```
     ✓ QUESTION_OR_GAP 10/10 a question or a 'par...' twist that holds the answer back
     ✓ SHORT           10/10 first sentence 2 words (spoken in under 3 s at <= 9)
     ✓ NO_INTRO         5/5  no intro or setup words in the first 4
```

## ig-reel beats
```
  0:15.6   5.1s          Har saal SIP 15% badhao. Bas. ₹3.6 crore ban jaata hai ₹25 crore.
                         ^ 5.1s on one beat
  0:20.7   2.9s          Par kya ye asli ₹25 crore hai? Nahi.
  0:23.6   3.3s          Mehngai ke baad, aaj ke sirf ₹2.4 crore.
  0:26.9   3.3s  CTA     ₹25 crore wala poora chart chahiye? Comment karo CHART.
------------------------------------------------------------------------
  - Beat(s) 6 run past 4s. Either split the line or change what is on screen inside it. A static frame is where people leave.
  - Loops: the last beat repeats "25, crore" from the hook. Second watches are free reach.
  - Length is on target (30.2s against 32.0s).

```

## ig-human
```
                0 invisible, 0 em dash, 0 curly quote, 0 ellipsis, 0 hard space
  VOICE         #######.................  30.0
                0.0 contractions, 0.0 personal pronouns per 100 words, 0 structural tell(s)
--------------------------------------------------------------
  HUMAN SCORE   ###########.............  44.5   FLAGGED

  Weakest signal: BURSTINESS. Fix that first.

```

## Length
~29.1s at 165 wpm
