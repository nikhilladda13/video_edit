# Script gate: pp-bankpaisa (2027-01-01)

## Loop map
- Q|₹100 roz! UPI fail hua? Toh bank tumhe dega.
- A+Q|RBI ka rule hai. Par pehle... fraud ka paisa wapas milta hai?
- A|Haan, poora. 5 din mein bank ko batao. Bas OTP share na kiya ho.
- Q|Ab ₹100 roz kab milega?
- A|Paisa kata, pahuncha nahi? Agle din tak nahi lauta, toh roz ₹100.
- A+Q|ATM ne cash nahi diya? 5 din baad se. Aur maangna padega?
- A|Nahi. Bank ko khud daalna hai.
- CTA|Kabhi paisa atka hai? Comment karo HAAN ya NAA... aur apna ₹100 mat chhodna.

## ig-reel hookscore (line 1)
```
                2 concrete marker(s): 100, Toh
  STAKES        #################.......  70.0
                1 tension marker(s): fail
  FRONTLOAD     ######################## 100.0
                payload at word 1
  ADDRESS       ########................  35.0
                third person, nobody in the room
--------------------------------------------------------------
  HOOK SCORE    ###############.........  62.6   OK

  Weakest property: ADDRESS. Fix that one and re-run.

```

## hookgate
```
     ✓ QUESTION_OR_GAP 10/10 a question or a 'par...' twist that holds the answer back
     ✓ SHORT           10/10 first sentence 2 words (spoken in under 3 s at <= 9)
     ✓ NO_INTRO         5/5  no intro or setup words in the first 4
```

## ig-reel beats
```
                         ^ 4.4s on one beat
  0:23.3   2.2s          Nahi. Bank ko khud daalna hai.
  0:25.4   5.1s  CTA     Kabhi paisa atka hai? Comment karo HAAN ya NAA... aur apna ₹100 mat chhodna.
                         ^ 5.1s on one beat
------------------------------------------------------------------------
  - Beat 1 takes 3.3s to say. Cut it to 8 words or fewer, or the hook lands after the decision has been made.
  - Beat(s) 2, 3, 5, 6, 8 run past 4s. Either split the line or change what is on screen inside it. A static frame is where people leave.
  - Loops: the last beat repeats "100" from the hook. Second watches are free reach.
  - Length is on target (30.5s against 32.0s).

```

## ig-human
```
                0 invisible, 0 em dash, 0 curly quote, 0 ellipsis, 0 hard space
  VOICE         #######.................  30.0
                0.0 contractions, 0.0 personal pronouns per 100 words, 0 structural tell(s)
--------------------------------------------------------------
  HUMAN SCORE   ##########..............  43.6   FLAGGED

  Weakest signal: BURSTINESS. Fix that first.

```

## Length
~30.5s at 165 wpm
