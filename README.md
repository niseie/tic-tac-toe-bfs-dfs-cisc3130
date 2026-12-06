# CISC 3130 Homework 5 - Yanalis - 12/06/26

## Features I chose (1C)
1. ScoreBoard (#5)
2. Highlight the winning line(#6)
3. Polish the page (#8)

## Part 1B answers 

**BFS and DFS visit the same number of states. What is different about the order they visit them in?**

BFS visits nodes level by level in order. and DFS does not follow them in order, it goes into one branch, and visits every node in that branch no matter the depth.

        A
       / \
      B   C
     / \   \
    D   E   F   
for example:
BFS would visit this like: A > B > C > D > E > F
DFS would visit this like: A > B > D > E > C > F

BFS finishes level 1 (B,C) before touching the second level, meanwhile DFS would finish the entirety of B's side of the subtree before touching the right side.

**Why does the code keep a visited Set, and what is stored in it?**

The same board can be reached by playing moves in a different order. Without the visited set the search would explore the board and everything after it many unnessary times. The visited set allows for allows for the search to skip a board it has already seen, so each board gets explored and counted only once.

