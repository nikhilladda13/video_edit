# Script gate: pp-bd01-parleg (2027-01-02)

## Loop map
- Q|₹5 ka Parle-G… ab Ambani ke nishane pe! Par is baar formula fail hoga. Kyun?
- A+Q|Reliance ne ₹5 se milte-julte 9 biscuit utaare. Formula kya hai?
- A+Q|Campa wala. Cola aadhe daam pe, aur ₹4,700 crore ki sale. Biscuit mein kyun nahi?
- A+Q|Parle-G pehle se ₹5 ka hai, isse sasta kitna? Toh asli hathiyaar?
- A+Q|30 lakh dukaanein, aur dukaandaar ko zyada margin. Jeet pakki?
- Q|Nahi. Ek cheez paise se nahi milti.
- A|Aadat. Log bina soche Parle-G uthate hain.
- A|Shelf pe jagah khareed sakte ho… chai ke cup mein nahi.
- CTA|Aise business decode ke liye follow karo Paisa Plot.

## ig-reel hookscore (line 1)
```
                5 concrete marker(s): 5, Ambani, Kyun
  STAKES        #################.......  70.0
                1 tension marker(s): fail
  FRONTLOAD     ######################## 100.0
                payload at word 1
  ADDRESS       ########................  35.0
                third person, nobody in the room
--------------------------------------------------------------
  HOOK SCORE    ##############..........  57.2   OK

  Weakest property: ADDRESS. Fix that one and re-run.

```

## hookgate
```
     ✓ QUESTION_OR_GAP 10/10 a question or a 'par...' twist that holds the answer back
     ✓ SHORT           10/10 first sentence 3 words (spoken in under 3 s at <= 9)
     ✓ NO_INTRO         5/5  no intro or setup words in the first 4
```
hookgate 55 (remake of https://www.instagram.com/reel/DhVQDfCyj2t/ (harsh.solankii EP22 Ambani vs Parle-G, 54 s): reference hook kept, not blocking)

## ig-reel beats
```
  0:22.9   2.5s          Nahi. Ek cheez paise se nahi milti.
  0:25.4   2.5s          Aadat. Log bina soche Parle-G uthate hain.
  0:28.0   4.0s          Shelf pe jagah khareed sakte ho… chai ke cup mein nahi.
  0:32.0   3.3s  CTA     Aise business decode ke liye follow karo Paisa Plot.
------------------------------------------------------------------------
  - Beat 1 takes 5.5s to say. Cut it to 8 words or fewer, or the hook lands after the decision has been made.
  - Beat(s) 1, 3, 4 run past 4s. Either split the line or change what is on screen inside it. A static frame is where people leave.
  - Loops: the last beat repeats "ke" from the hook. Second watches are free reach.
  - 3.3s over target. Cut about 9 words.

```

## ig-human
```
                0 invisible, 0 em dash, 0 curly quote, 2 ellipsis, 0 hard space
  VOICE         #######.................  30.0
                0.0 contractions, 0.0 personal pronouns per 100 words, 0 structural tell(s)
--------------------------------------------------------------
  HUMAN SCORE   ############............  49.6   FLAGGED

  Weakest signal: BURSTINESS. Fix that first.

```

## Length
~35.3s at 165 wpm
