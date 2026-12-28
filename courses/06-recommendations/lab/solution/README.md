# Solution: Recommendations

The answers that you can count or decide yourself, for steps 2 and 3. Try each step before you read them.

## Step 2: the incidents

| Cause | Incidents | Number of incidents | Total duration |
| :--- | :--- | :---: | :---: |
| Software update | 2, 3, 7, 11 | 4 | 60 + 20 + 40 + 35 = 155 minutes |
| Network | 1, 5, 10 | 3 | 30 + 90 + 50 = 170 minutes |
| Wrong value | 6, 9, 12 | 3 | 15 + 25 + 20 = 60 minutes |
| Unknown | 4, 8 | 2 | 45 + 10 = 55 minutes |
| **Total** | | **12** | **440 minutes** |

Another good answer separates the damaged cable (incidents 1 and 5, 120 minutes) from the network of the provider
(incident 10, 50 minutes). The total stays the same.

The choice of the first problem depends on the criterion. The network causes the longest interruptions, and the software
updates cause the most incidents. The file does not say which one matters more: the team must decide.

## Step 3: the messages

| Message | Category |
| :---: | :--- |
| 1 | payment |
| 2 | account |
| 3 | account |
| 4 | delivery |
| 5 | payment |
| 6 | delivery |
| 7 | payment |
| 8 | payment |
| 9 | account |
| 10 | delivery |

Message 8 is the mistake of our model, which answered `account`. The message is about an amount to pay, so we expect `payment`.
In another company, the team could decide differently. This is why we write the expected answers before the test.
