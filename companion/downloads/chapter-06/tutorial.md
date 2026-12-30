# Chapter 6 — Plan your inquiry tracker
## Scenario
Bright Window Photography, a fictional photography business, receives email inquiries. Some are missed and a follow-up email may accidentally become a second record. Define a small tracker before asking anyone to build it.
## Steps
1. Read sample-current-workflow.md and sample-inquiries.csv. Use prompt 01 to describe the actual current workflow. Check that the missed and duplicate inquiries appear as separate problems.
2. Use prompt 02 to document the handoffs, where information gets lost, and who owns review. Correct the map before moving ahead.
3. Use prompt 03 to define just enough functionality for the first usable version. You should be able to review a list of inquiries, record an owner, status and next step, detect duplicates for review and see missing information.
4. Run prompt 04 to describe what is deliberately out of scope and turn the fixture rows into pass/fail acceptance checks. Verify each expected result manually from the fixture; do not ask for source code or implementation yet.
5. Run prompt 05 to generate a one-page handoff for Chapter 7. Save it as a document, review it, and give it to Dot for coordination when ready. Nothing has been built yet. Ask Dot to review the requirements with you; act as the project manager in the next chapter and test each phase before authorizing the next.
## Challenge
A fifth fictional inquiry shares the same customer's email but is about a different service on a different date. Add it to your input and specify how your tracker flags this new or uncertain match for the owner to resolve, instead of silently merging or discarding it. Plan for an ambiguous match and a missing contact method. Don't merge or delete records automatically.
## Deliverable
A workflow map, V1 must-have list, excluded features, data fields, acceptance checks and a reviewed build handoff. Do not build or deploy in this chapter.
