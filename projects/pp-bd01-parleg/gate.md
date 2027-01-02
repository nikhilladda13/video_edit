# Script gate: pp-bd01-parleg (2027-01-02)

## Loop map
- Q|₹5 mein ab zyada biscuit milega? 2027 mein Ambani vs Parle-G.
- A+Q|Ambani ka tarika ek hai: sasta becho. Campa, Coke se aadhe daam pe. Par ₹5 ka aadha?
- A+Q|₹2.50 ka biscuit koi nahi bechega. Toh ladai kis pe hogi?
- A+Q|Packet ke andar kitna maal. Aur yahin Parle khud phansa hai.
- A|Parle ke CMO ne khud kaha: ₹5 mein poora maal dena mushkil hai, packet aur chhota ho sakta hai.
- A+Q|Yaani Ambani ka mauka: usi ₹5 mein zyada biscuit. Par Parle ke paas ek hathiyaar hai…
- A|75 lakh dukaanein. Reliance se dhai guna.
- CTA|Tum ₹5 mein kaunsa loge, Parle-G ya zyada biscuit wala? Comment karo.

## ig-reel hookscore (line 1)
```
                4 concrete marker(s): 5, 2027, Ambani, Parle
  STAKES        #################.......  70.0
                1 tension marker(s): vs
  FRONTLOAD     ######################## 100.0
                payload at word 1
  ADDRESS       ########................  35.0
                third person, nobody in the room
--------------------------------------------------------------
  HOOK SCORE    ###############.........  61.2   OK

  Weakest property: ADDRESS. Fix that one and re-run.

```

## hookgate
```
     ✓ QUESTION_OR_GAP 10/10 a question or a 'par...' twist that holds the answer back
     ✓ SHORT           10/10 first sentence 6 words (spoken in under 3 s at <= 9)
     ✓ NO_INTRO         5/5  no intro or setup words in the first 4
```

## ig-reel beats
```
                         ^ 5.8s on one beat
  0:31.3   2.5s          75 lakh dukaanein. Reliance se dhai guna.
  0:33.8   4.4s  CTA     Tum ₹5 mein kaunsa loge, Parle-G ya zyada biscuit wala? Comment karo.
                         ^ 4.4s on one beat
------------------------------------------------------------------------
  - Beat 1 takes 4.0s to say. Cut it to 8 words or fewer, or the hook lands after the decision has been made.
  - Beat(s) 4, 6, 7, 9 run past 4s. Either split the line or change what is on screen inside it. A static frame is where people leave.
  - Loops: the last beat repeats "5, biscuit, mein" from the hook. Second watches are free reach.
  - 6.2s over target. Cut about 17 words.

```

## ig-human
```
                0 invisible, 0 em dash, 0 curly quote, 1 ellipsis, 0 hard space
  VOICE         #######.................  30.0
                0.0 contractions, 0.0 personal pronouns per 100 words, 0 structural tell(s)
--------------------------------------------------------------
  HUMAN SCORE   ##############..........  58.0   REVIEW

  Weakest signal: VOICE. Fix that first.

```

## Length
~37.8s at 165 wpm
