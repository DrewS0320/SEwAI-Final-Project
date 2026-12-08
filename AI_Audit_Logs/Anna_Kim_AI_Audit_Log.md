# KartScope - AI Audit Log

**Student:** Anna Kim  
**Course:** Software Engineering with AI  
**Project:** KartScope - Mario Kart 8 Deluxe Time Trial Analyzer  

## 1. My role and AI tools

My main responsibilities included PostgreSQL database integration using Supabase, 
user authentication, password recovery, race history, and the development of the 
Skill Progression page.

Throughout the project, I used ChatGPT for implementation,
debugging, and testing. Since most of my responsibilities involved
common web development features, ChatGPT was quite effective in
helping me complete them. Its step by step guidance also helped me
better understand how different components should work together.

## 2. How AI accelerated work and where it failed

| Task | AI contribution | Challenges and limitations |
|---|---|---|
| Database integration | Helped design the database schema and configure PostgreSQL. | Several troubleshooting attempts were needed to establish a secure connection to Supabase. |
| Authentication | Helped implement registration, login, JWT sessions, and password recovery. | Generated code needed to be adjusted to fit our existing application. |
| Race history | Helped connect the scoring system to the database. | AI needed additional context about the existing analysis implementation. |
| Skill Progression | Helped implement performance statistics, charts, and race history. | The implementation needed to match our database structure and actual race data. |
| Security | Helped identify potential unauthorized access and ownership issues. | Security concerns still required manual investigation and testing. |
| Debugging | Helped explain errors and suggest solutions. | Sometimes AI suggested similar solutions multiple times without identifying the actual cause of the problem. |

## 3. Activity log

### A01 - Database integration

- **AI request:** Help me set up PostgreSQL and connect it to our application.
- **AI contribution:** Helped create the database schema, configure
  the database connection, and set up Supabase.
- **Limitation:** I encountered a `SELF_SIGNED_CERT_IN_CHAIN` error
  when connecting to Supabase.
- **Resolution:** With the help of ChatGPT, I configured SSL
  certificate verification and updated the database connection.
- **Verification:** Checked the database tables, registered an
  account, and confirmed that the application could store and
  retrieve data.
- **Git reference:** [32b10fd](https://github.com/DrewS0320/SEwAI-Final-Project/commit/32b10fd),
  [PR #13](https://github.com/DrewS0320/SEwAI-Final-Project/pull/13).

### A02 - User authentication and password recovery

- **AI request:** Help me to implement registration, login, logout, and password recovery step by step.
- **AI contribution:** Guided implementation of password hashing, JWT
  authentication, session cookies, and email-based password
  recovery using Resend.
- **limitation:** I needed to integrate these features in overall style of the frontend that my teammate implemented.
- **Verification:** Created accounts, tested login and logout,
  checked database records, and successfully reset my password
  through an email link.
- **Git reference:** [f1a6d46](https://github.com/DrewS0320/SEwAI-Final-Project/commit/f1a6d46),
  [5c4e7a1](https://github.com/DrewS0320/SEwAI-Final-Project/commit/5c4e7a1).

### A03 - Race history and Skill Progression

- **AI request:** Automatically save scored races
  and display user's performance over time. Help me to implement a Skill Progression Page.
- **AI contribution:** Helped implement database insertion, the
  race history API, performance calculations, and charts using
  Recharts.
- **Limitation:** Since my teammate developed the scoring system,
  I needed to provide ChatGPT with the existing source code and
  explain how the analysis results were structured.
- **Resolution:** I worked on one feature at a time and preserved
  the existing scoring implementation.
- **Verification:** Uploaded actual gameplay videos, checked the
  saved database records, and verified that the statistics and
  charts reflected the race results correctly.
- **Git reference:** [ac8a12b](https://github.com/DrewS0320/SEwAI-Final-Project/commit/ac8a12b).

### A04 - User data isolation and security

- **AI request:** How can I make sure users can only access their own
  race results.
- **AI contribution:** Helped identify potential unauthorized
  access issues and implement ownership verification.
- **Limitation:** Authentication alone was not enough to prevent
  users from accessing another user's race analysis.
- **Resolution:** I added ownership checks to the analysis API
  routes and associated stored race results with individual
  user IDs.
- **Verification:** Created separate accounts and checked that
  each account displayed only its own race history.
- **Git reference:** [ac8a12b](https://github.com/DrewS0320/SEwAI-Final-Project/commit/ac8a12b).

## 4. Verification of AI assisted implementation

| Feature | Verification method | Result |
|---|---|---|
| Database connection | Checked PostgreSQL tables and application connectivity. | Successful |
| Registration and login | Created accounts and logged in. | Successful |
| Logout | Tested ending the user session. | Successful |
| Password recovery | Requested a reset email and logged in with the new password. | Successful |
| Race result storage | Uploaded real gameplay videos and checked database records. | Successful for tested recordings |
| Skill Progression | Checked statistics, charts, and race history. | Successful |
| User data isolation | Tested race history using separate accounts. | Successful |
| Frontend build | Ran `npm.cmd run build`. | Successful |
| TypeScript validation | Ran `npx.cmd tsc --noEmit`. | No errors reported |

## 5. Verification limitations

Most of the features I implemented were verified through manual 
functional and integration testing. I also performed a production
build and TypeScript validation. Although I tested features 
throughout development, I did not maintain a separate verification record 
for every individual code change.

## 6. Individual reflection

### What went well:

ChatGPT helped me save a lot of development time, when
implementing authentication, database integration, and Skill
Progression. It was also helpful in explaining errors and
identifying potential security issues. Every time I was confused 
or unsure of AI's methods or suggestions, I always could just ask
it to explain more in depth or step by step.

### What did not go well:

Sometimes AI suggested solutions without fully considering the
existing implementation. To overcome this, I started providing
more context, explaining our existing implementation and it's logicin details.
I was asking AI to help me with one feature at a time, so I learn and make sure I understand
each step of the implementation well. It's my first semester taking Software Engineering class,
and therefore, it was my first time working on application and learning how everything connects
and how to make sure it's working and secure. ChatGPT guided me really well and I'm very satisfied
with how much I learned from it.

### What I would try next:

In future projects, I would like to experiment with different AI 
tools and compare how effective they are for different development tasks 
instead of relying mainly on ChatGPT. I think that's my only thought 
when it comes to what I would try next time when it comes to AI tools.

Overall, I found AI very helpful throughout development, especially as a learning tool.
