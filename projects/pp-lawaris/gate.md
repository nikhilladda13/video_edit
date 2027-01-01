# Script gate: pp-lawaris (2027-01-01)

## Loop map
- Q|₹86,917 crore bank mein pade hain. Tumhara bhi ho sakta hai, 2 minute mein check karo?
- A+Q|10 saal kisi ne chhua nahi, toh bank ne RBI ko de diya. Wapas milega?
- A+Q|Haan, byaaj ke saath. Par tumhara hai, pata kaise chale?
- A+Q|RBI ki UDGAM website pe naam aur bank daalo. Match mila? Phir?
- A|Bank jao, KYC do, paisa wapas.
- Q|Par sirf apna naam daala? Galti kar di.
- A|Maa-baap, dada-dadi ka naam bhi daalo.
- CTA|Ghar walon ko bhejo. Shayad ₹86,917 crore mein tumhara bhi hai.

## ig-reel hookscore (line 1)
```
                3 concrete marker(s): 86,917, 2 minute, Tumhara
  STAKES        #####...................  20.0
                0 tension marker(s) - nothing is at stake in this line
  FRONTLOAD     ######################## 100.0
                payload at word 1
  ADDRESS       ########................  35.0
                third person, nobody in the room
--------------------------------------------------------------
  HOOK SCORE    ###########.............  43.9   WEAK

  Weakest property: STAKES. Fix that one and re-run.

```

## hookgate
```
     ✓ QUESTION_OR_GAP 10/10 a question or a 'par...' twist that holds the answer back
     ✓ SHORT           10/10 first sentence 6 words (spoken in under 3 s at <= 9)
     ✓ NO_INTRO         5/5  no intro or setup words in the first 4
```

## ig-reel beats
```
  0:19.3   2.2s          Bank jao, KYC do, paisa wapas.
  0:21.4   2.9s          Par sirf apna naam daala? Galti kar di.
  0:24.4   2.2s          Maa-baap, dada-dadi ka naam bhi daalo.
  0:26.6   4.0s  CTA     Ghar walon ko bhejo. Shayad ₹86,917 crore mein tumhara bhi hai.
------------------------------------------------------------------------
  - Beat 1 takes 5.8s to say. Cut it to 8 words or fewer, or the hook lands after the decision has been made.
  - Beat(s) 1, 2, 4 run past 4s. Either split the line or change what is on screen inside it. A static frame is where people leave.
  - Loops: the last beat repeats "86,917, bhi, crore" from the hook. Second watches are free reach.
  - Length is on target (30.5s against 32.0s).

```

## ig-human
```
                0 invisible, 0 em dash, 0 curly quote, 0 ellipsis, 0 hard space
  VOICE         #######.................  30.0
                0.0 contractions, 0.0 personal pronouns per 100 words, 0 structural tell(s)
--------------------------------------------------------------
  HUMAN SCORE   #############...........  54.0   REVIEW

  Weakest signal: VOICE. Fix that first.

```

## Length
~30.5s at 165 wpm
