# Chapter 4 — Connected apps: catch a conflicting deadline
## Scenario
You own a fictional website design business. A customer specified Friday, then wrote Monday. The homepage design is awaiting approval. Use Dot, or ChatGPT in a manual test, to surface the issue without sending anything.
## What you need
Use the existing Gmail connection from Chapter 3 if you have an isolated approved fictional test mailbox where the supplied messages already exist. Open the permission summary and ensure access is appropriately limited. Do not put fictional records into a real client mailbox or change permissions for the exercise. Otherwise attach the sample emails and contract. Do not send or upload customer information.
## Steps
1. Open the prompt download. Run companion prompt 01 to establish permissions and the review-only rule. Read the response; if the scope cannot be verified, use the attached sample files instead.
2. Run prompt 02 on the two fictional emails and the contract. Use only the sample records; include sources and message dates. Check that the result flags the Friday/Monday conflict, reports the agreed Friday only if supported, notes pending design approval, and makes no promise to the client.
3. In a fresh conversation, repeat with only the two emails using prompt 03. Verify that it reports the missing contract rather than treating either date as settled.
4. Run prompt 04 to plan a fictional test. Save expected outcomes first, then generate varied fictional records in a separate Chat. Inspect them to ensure the expected answers are known before administering the test. Evaluate the assistant's result against those answers. Use the six cases in the sample test plan as a starter.
5. Use prompt 05 to revise any failed rule and rerun the original cases plus new cases. Keep owner review even after all your tests pass.
## Challenge
Use the provided extended-test-cases.csv. Record each outcome you expect before testing. Confirm the source, conflict, missing evidence and no-external-send rules all hold. Try an inaccessible record and an email requesting an automatic reply. Add at least two variations of your own. Note what you would change after any failure.
## Deliverable
A private conflict alert with source evidence, a test scorecard with each case marked pass/fail, and a corrected instruction set. Do not send a client reply or alter a real record. The owner decides how to resolve the dates.
