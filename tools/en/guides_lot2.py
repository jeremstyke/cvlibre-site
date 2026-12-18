# Lot de 10 guides anglais (US) demandé par Jeremy le 18 déc 2026. Chargé à la fin de guides_data.py.
# Conseils généraux, aucun chiffre ni statistique inventés.

T = "/en/resume-tips/"
B = '<a href="/en/resume-builder/">free resume builder</a>'
CL = '<a href="/en/cover-letter/">free cover letter tool</a>'
EX = '<a href="/en/resume-examples/">resume examples by job</a>'

def g(slug, title, desc, body):
    return {"slug": slug, "job": "Resume", "title": title, "desc": desc, "body": body}

LOT = []

LOT.append(g("resume-summary-examples", "Resume Summary Examples and How to Write Yours",
"How to write a resume summary that makes a recruiter keep reading, with a simple formula and examples for experienced workers, career changers and beginners.",
f"""
<p>The summary is the short paragraph at the top of your resume, right under your name and contact details. It is often the first thing a recruiter reads, and sometimes the only thing they read before deciding whether to look at the rest. In two or three sentences, it should say who you are as a professional, what you are good at and what you are looking for.</p>
<p>This guide gives you a simple formula, examples for different situations and the mistakes that make a summary forgettable. You can write yours directly in the {B}.</p>
<h2>What a resume summary is (and is not)</h2>
<p>A resume summary is a short professional introduction. It is not a list of personality traits, and it is not your life story. Think of it as the answer you would give if a hiring manager asked, "So, tell me about yourself," and you had ten seconds.</p>
<p>You may also hear about the <strong>resume objective</strong>. An objective focuses on what you want ("Seeking a position in marketing"). A summary focuses on what you offer. Most job seekers should write a summary. A short objective can still work for a first job or a career change, as long as it also says what you bring.</p>
<h2>A simple formula</h2>
<p>Most strong summaries follow the same structure:</p>
<ol>
<li><strong>Your title and experience.</strong> "Customer service representative with 4 years of experience in a busy call center."</li>
<li><strong>Two or three strengths that match the job.</strong> "Skilled in resolving billing issues, de-escalating upset callers and documenting cases accurately."</li>
<li><strong>A result or a quality that sets you apart, or what you are looking for.</strong> "Known for consistently positive customer feedback. Looking to grow into a team lead role."</li>
</ol>
<p>Keep it between two and four lines on the page. If it runs longer, cut the adjectives first.</p>
<h2>Resume summary examples by situation</h2>
<h3>Experienced professional</h3>
<div class="ex"><p>Project coordinator with 6 years of experience in commercial construction. Skilled in scheduling, vendor coordination and budget tracking on projects with several subcontractors. Known for keeping teams aligned and documentation complete from kickoff to closeout.</p></div>
<div class="ex"><p>Registered nurse with 5 years of emergency department experience. Calm under pressure, skilled in triage, patient assessment and clear communication with families. Current BLS, ACLS and PALS certifications.</p></div>
<h3>Career changer</h3>
<div class="ex"><p>Former retail store manager moving into human resources, with 7 years of experience hiring, training and scheduling teams of up to 20 people. Completed an HR fundamentals course. Brings strong people skills and practical experience with employee onboarding.</p></div>
<div class="ex"><p>Teacher transitioning into instructional design, with 8 years of experience creating lessons and assessments for diverse learners. Comfortable with learning management systems and basic video editing. Looking to design engaging training for adult learners.</p></div>
<h3>Student or first job</h3>
<div class="ex"><p>Business administration student with part-time experience in customer service and a strong record of reliability. Comfortable with spreadsheets and point-of-sale systems. Looking for a summer internship in operations or sales.</p></div>
<div class="ex"><p>Recent high school graduate with volunteer experience at a food bank and strong communication skills. Punctual, eager to learn and available for full-time work, including weekends.</p></div>
<h3>Returning to work</h3>
<div class="ex"><p>Administrative professional returning to work after several years of family care, with 6 years of prior experience supporting managers in a corporate office. Recently refreshed skills in Microsoft Excel and Google Workspace. Organized, discreet and ready to contribute right away.</p></div>
<h2>How to tailor your summary for each job</h2>
<p>Your summary is the easiest part of your resume to adapt. Before you apply, read the job posting and underline the two or three skills that appear most often or first. If they are true for you, put them in your summary using the same words. A recruiter scanning for "inventory management" will notice those exact words faster than a synonym.</p>
<p>You do not need to rewrite everything. Keep a base summary and change one sentence for each application. It takes a few minutes and makes your resume look written for this job, not for any job.</p>
<h2>Words that help and words that hurt</h2>
<p>Concrete words help: job titles, years of experience, tools, certifications, types of customers or patients, and results you can explain. Vague words hurt, because every candidate uses them. Compare:</p>
<div class="ex ba"><p><span class="tag bad">Weak</span> Hardworking, motivated team player with excellent communication skills and a passion for success.</p><p><span class="tag good">Better</span> Warehouse associate with 3 years of experience in picking, packing and shipping. Trained on forklifts and handheld scanners, with a strong record of order accuracy.</p></div>
<p>The second version uses fewer adjectives and says much more. If you want to show a quality like "team player," prove it with a fact instead: "Trained 5 new hires on safety procedures."</p>
<h2>Should you write in the first person?</h2>
<p>On a US resume, the usual style leaves out "I" and "my." Write "Customer service representative with 4 years of experience," not "I am a customer service representative." It saves space and reads faster. Be consistent: do not switch between the two styles in the same resume.</p>
<h2>Common mistakes to avoid</h2>
<ul>
<li><strong>Being too long.</strong> More than four lines starts to look like a cover letter.</li>
<li><strong>Using only adjectives.</strong> "Dynamic, results-driven, detail-oriented" tells the recruiter nothing they can check.</li>
<li><strong>Talking only about what you want.</strong> "Looking for a job where I can grow" is about you, not the employer.</li>
<li><strong>Repeating your job titles.</strong> The summary should connect your experience, not list it again.</li>
<li><strong>Claiming results you cannot explain.</strong> Every number you write may come up in an interview.</li>
</ul>
<h2>Frequently asked questions</h2>
<p><strong>Do I need a summary on my resume?</strong><br>It is not mandatory, but it helps most people, especially career changers and candidates with varied experience. It frames the rest of your resume.</p>
<p><strong>How long should a resume summary be?</strong><br>Two to four lines, or about 40 to 70 words.</p>
<p><strong>Can I use the same summary for my LinkedIn profile?</strong><br>Your LinkedIn "About" section can be longer and more personal, but your resume summary is a good starting point.</p>
<p>Next, read how to choose <a href="{T}skills-for-resume/">the right skills for your resume</a>, or see summaries in context in our {EX}.</p>
"""))

LOT.append(g("skills-for-resume", "Skills for a Resume: How to Choose and List Them",
"Which skills to put on a resume, how to find the ones employers want, and how to list hard skills and soft skills so recruiters and applicant tracking systems notice them.",
f"""
<p>The skills section is one of the most scanned parts of a resume. Recruiters use it to check quickly whether you have what the job needs, and applicant tracking systems (ATS) often search for specific skill names. Choosing the right skills, and listing them the right way, can decide whether your resume gets a closer look.</p>
<p>This guide explains the difference between hard and soft skills, how to find the skills an employer wants and how to present them. You can add your skills directly in the {B}.</p>
<h2>Hard skills and soft skills</h2>
<p><strong>Hard skills</strong> are specific abilities you can learn and often prove: using a forklift, writing SQL queries, taking vital signs, using QuickBooks, speaking Spanish, welding. They are easy to check and easy to search for.</p>
<p><strong>Soft skills</strong> are ways of working with people and tasks: communication, problem solving, organization, patience, leadership. They matter a lot, but every candidate claims them, so they are harder to believe on paper.</p>
<p>A strong resume leads with hard skills in the skills section and proves soft skills inside the work experience. Instead of writing "leadership" in a list, write "Led a team of 6 cashiers on weekend shifts" under your job.</p>
<h2>Step 1: Read the job posting carefully</h2>
<p>The best source of skills is the job posting itself. Read it twice and note:</p>
<ul>
<li>Skills listed under "Requirements" or "Qualifications"</li>
<li>Tools, software and equipment the posting names</li>
<li>Certifications or licenses it mentions</li>
<li>Words that appear more than once</li>
</ul>
<p>Then keep only the ones that are true for you. Never add a skill you do not have: it can come up in an interview or a skills test, and it damages your credibility.</p>
<h2>Step 2: Use the employer's words</h2>
<p>If the posting says "customer relationship management (CRM) software" and you have used one, write it the same way. If it says "Microsoft Excel," write Excel rather than "spreadsheets." Applicant tracking systems often match exact words, and a recruiter scanning quickly looks for the terms they wrote. Using the same vocabulary is not cheating; it is making your real experience easy to find.</p>
<h2>Step 3: Choose six to ten skills</h2>
<p>A list of thirty skills looks padded and hides the important ones. Pick six to ten, and put first the ones that matter most for this job. If you have many technical skills, group them in short categories:</p>
<div class="ex"><p><strong>Software:</strong> Excel, QuickBooks, Salesforce<br><strong>Languages:</strong> English (native), Spanish (conversational)<br><strong>Certifications:</strong> OSHA 10, forklift operator</p></div>
<h2>Examples of hard skills by field</h2>
<ul>
<li><strong>Office and administration:</strong> calendar management, data entry, Microsoft Office, Google Workspace, bookkeeping, filing systems</li>
<li><strong>Healthcare:</strong> vital signs, electronic health records, phlebotomy, patient education, infection control, CPR and BLS</li>
<li><strong>Retail and hospitality:</strong> point-of-sale systems, cash handling, inventory, merchandising, food safety</li>
<li><strong>Warehouse and logistics:</strong> forklift operation, order picking, shipping and receiving, inventory software, safety procedures</li>
<li><strong>Trades:</strong> blueprint reading, power tools, electrical wiring, welding, preventive maintenance</li>
<li><strong>Technology:</strong> programming languages, databases, cloud platforms, technical support, network troubleshooting</li>
<li><strong>Marketing and sales:</strong> CRM software, social media management, email marketing, prospecting, negotiation</li>
</ul>
<h2>Soft skills employers value</h2>
<p>Soft skills still deserve a place on your resume, but show them rather than list them. Here is how a few common ones can appear in your experience:</p>
<ul>
<li><strong>Communication:</strong> "Explained billing options to customers by phone and email."</li>
<li><strong>Problem solving:</strong> "Found the cause of repeated shipping errors and changed the packing checklist."</li>
<li><strong>Organization:</strong> "Kept schedules for 3 managers without conflicts."</li>
<li><strong>Teamwork:</strong> "Covered other stations during staff shortages."</li>
<li><strong>Reliability:</strong> "Never missed a scheduled shift in two years."</li>
</ul>
<p>Only write facts you can back up. A specific, modest fact is more convincing than a big claim.</p>
<h2>Where to put your skills</h2>
<p>Most resumes have a dedicated skills section after the work experience, or near the top for technical jobs and career changers. The most important skills should also appear in two other places: your summary and your work experience bullet points. When a skill shows up in all three, the recruiter sees both the claim and the proof.</p>
<h2>Should you rate your skill level?</h2>
<p>Bars, stars and percentages look nice but say little: what does "80% in Excel" mean? They can also confuse applicant tracking systems. Instead, use plain words when the level matters, especially for languages: native, fluent, professional, conversational, basic. For software, you can name what you do with it: "Excel (pivot tables, VLOOKUP)."</p>
<h2>Skills when you have little experience</h2>
<p>Students and first-time job seekers have more skills than they think. Look at school projects, volunteering, sports, clubs and family responsibilities. Did you manage a budget for an event, use design software for a class, or train younger players? Those are real skills. Read our guide to <a href="{T}resume-with-no-experience/">writing a resume with no experience</a> for more ideas.</p>
<h2>Common mistakes to avoid</h2>
<ul>
<li>Listing skills the job does not need, which hides the ones it does</li>
<li>Claiming advanced skills you cannot demonstrate in an interview or test</li>
<li>Using only soft skills such as "hardworking" or "team player"</li>
<li>Forgetting tools and software, which are easy keywords for an ATS</li>
<li>Outdated skills that make you look behind the times, unless the job asks for them</li>
</ul>
<h2>Frequently asked questions</h2>
<p><strong>How many skills should I put on my resume?</strong><br>Six to ten is a good range for most people. Technical roles can have more if they are grouped clearly.</p>
<p><strong>Should I include basic computer skills?</strong><br>Yes for jobs where they matter, but name the tools: "Microsoft Word, Excel and Outlook" is better than "computer skills."</p>
<p><strong>Do languages count as skills?</strong><br>Yes, and they can be a real advantage. List each language with your level.</p>
<p>Want to see skills chosen for a specific job? Browse our {EX}.</p>
"""))

LOT.append(g("how-to-write-a-cover-letter", "How to Write a Cover Letter (With Examples)",
"How to write a short cover letter that gets read: what to put in each paragraph, how to address it, how long it should be, and examples you can adapt.",
f"""
<p>A cover letter is a short letter you send with your resume. It explains why you want this job at this company and why you are a good fit. Not every employer reads cover letters, but when one is requested, or when you are changing careers, a good letter can make the difference between two similar candidates.</p>
<p>This guide shows you how to structure your letter paragraph by paragraph, with examples you can adapt. You can also write and download yours with the {CL}.</p>
<h2>When do you need a cover letter?</h2>
<ul>
<li><strong>When the posting asks for one.</strong> Skipping it can look like you did not read the instructions.</li>
<li><strong>When you are changing careers.</strong> The letter explains the connection your resume cannot show on its own.</li>
<li><strong>When you have a gap or an unusual path.</strong> A sentence or two can answer the question before it is asked.</li>
<li><strong>When you have a referral.</strong> Mention the person who recommended you in the first lines.</li>
</ul>
<p>If the posting says not to include one, follow that instruction.</p>
<h2>How long should a cover letter be?</h2>
<p>Short. Three or four paragraphs, and well under one page. Hiring managers are busy, and a letter that gets to the point is more likely to be read in full.</p>
<h2>The structure, paragraph by paragraph</h2>
<h3>1. The header and greeting</h3>
<p>Put your name and contact details at the top, then the date and the company name. Address the letter to a person if you can find the hiring manager's name in the posting or on the company's website. If you cannot, "Dear Hiring Manager" is professional and widely accepted. Avoid "To Whom It May Concern," which sounds old-fashioned.</p>
<h3>2. The opening: why you are writing</h3>
<p>Say which job you are applying for and give one strong reason to keep reading. Do not start with "My name is." Start with the job and your best match.</p>
<div class="ex"><p>I am excited to apply for the Customer Success Specialist position at your company. With four years of experience helping small business clients get the most out of software tools, I would bring hands-on support skills and a real interest in your product.</p></div>
<h3>3. The middle: proof that you fit</h3>
<p>Pick two or three requirements from the posting and show, with concrete examples, that you meet them. This is where you tell a short story your resume cannot: a problem you solved, a project you led, a result you are proud of.</p>
<div class="ex"><p>In my current role, I manage a portfolio of small business accounts and help each client through setup, training and renewals. When several clients struggled with the same feature, I wrote a short guide and a video walkthrough that our team now sends to every new customer. I enjoy turning confusing problems into simple steps.</p></div>
<h3>4. Why this company</h3>
<p>One or two sentences showing that you know who they are: their customers, their product, their values or a recent project. This tells the reader the letter was written for them, not sent to fifty companies.</p>
<div class="ex"><p>I have followed your company's growth with local restaurants and admire how your team keeps its tools simple for owners who are not tech experts. That is exactly the kind of customer I like working with.</p></div>
<h3>5. The closing</h3>
<p>Thank the reader, say you would welcome an interview and sign off politely.</p>
<div class="ex"><p>Thank you for your time and consideration. I would welcome the chance to discuss how I could help your customers succeed.<br>Sincerely,<br>Jordan Lee</p></div>
<h2>Tips to make your letter stronger</h2>
<ul>
<li><strong>Write a new letter for each job,</strong> or at least change the opening and the company paragraph. Generic letters are easy to spot.</li>
<li><strong>Do not repeat your resume.</strong> Add context, motivation and one or two stories instead.</li>
<li><strong>Use the posting's words</strong> for the skills you have.</li>
<li><strong>Keep the tone professional but natural.</strong> Write as you would speak in a good interview.</li>
<li><strong>Proofread.</strong> Read it out loud once. Check the company name and the job title twice.</li>
</ul>
<h2>Cover letter for a career change</h2>
<p>When you change fields, your letter does the important job of connecting the dots. Name the skills that transfer, show what you did to prepare (a course, a certification, volunteer work) and explain briefly why you want this new direction.</p>
<div class="ex"><p>After eight years in retail management, I am moving into human resources, the part of my job I have always enjoyed most. I have hired and trained more than fifty employees, built onboarding checklists and handled scheduling conflicts. I recently completed an HR fundamentals course and I am eager to bring this practical experience to your people team.</p></div>
<h2>Cover letter with little experience</h2>
<p>Focus on your education, internships, volunteer work and the qualities the job needs. Be specific about what you have done, even if it was not paid work, and show enthusiasm for learning.</p>
<h2>Common mistakes to avoid</h2>
<ul>
<li>Sending the same letter to every company</li>
<li>Talking only about what you want from the job</li>
<li>Writing more than one page</li>
<li>Getting the company name or job title wrong</li>
<li>Apologizing for your lack of experience instead of showing what you can do</li>
</ul>
<h2>How to send it</h2>
<p>If you apply online, upload the letter as a PDF unless the site asks for another format, or paste it into the text box if there is one. If you apply by email, you can write a shorter version in the body of the email and attach your resume. Name your files clearly, for example "Jordan-Lee-Cover-Letter.pdf."</p>
<h2>Frequently asked questions</h2>
<p><strong>Do employers still read cover letters?</strong><br>Some do and some do not. When it is requested, or when your path needs explaining, it is worth the effort.</p>
<p><strong>Can I use a template?</strong><br>Yes, as a structure. Make sure the content is specific to the job and the company.</p>
<p><strong>What should I do after sending my application?</strong><br>Read our guide on <a href="{T}how-to-follow-up-after-a-job-application/">how to follow up after a job application</a>.</p>
"""))

LOT.append(g("resume-with-no-experience", "How to Write a Resume With No Experience",
"How to write a resume for your first job: which sections to use, what to write when you have never worked, and examples for students and first-time job seekers.",
f"""
<p>Writing your first resume can feel impossible: how do you fill a page when you have never had a job? The good news is that employers hiring for entry-level roles do not expect years of experience. They look for reliability, willingness to learn and basic skills. Your resume just needs to show those things with real examples from school, volunteering and everyday life.</p>
<p>This guide shows you which sections to use and what to write in each. You can follow along in the {B}.</p>
<h2>Choose the right layout</h2>
<p>With little or no work experience, change the order of your sections so the strongest ones come first:</p>
<ol>
<li>Header (name and contact details)</li>
<li>Summary or objective</li>
<li>Education</li>
<li>Skills</li>
<li>Experience: volunteering, projects, internships, part-time or informal work</li>
<li>Activities, awards or interests, if they are relevant</li>
</ol>
<p>Keep it to one page. A short, clean resume looks more confident than one stretched with filler.</p>
<h2>Write a short objective or summary</h2>
<p>Two or three sentences saying who you are, what you can offer and what you are looking for.</p>
<div class="ex"><p>High school senior with volunteer experience at a community center and strong communication skills. Reliable, quick to learn and comfortable working with the public. Looking for a part-time position in retail, available evenings and weekends.</p></div>
<div class="ex"><p>Recent college graduate with a degree in communications and experience running social media for a student organization. Organized, creative and eager to start a career in marketing.</p></div>
<p>For more examples, read our guide to <a href="{T}resume-summary-examples/">resume summary examples</a>.</p>
<h2>Make your education section work for you</h2>
<p>When education is your main experience, give it more detail:</p>
<ul>
<li>School name, city and state, and graduation date (or expected date)</li>
<li>Your GPA if it is strong (many people include it when it is 3.0 or higher)</li>
<li>Relevant classes, for example accounting, computer science or health classes</li>
<li>Honors, awards and scholarships</li>
<li>Major projects, especially group projects with a clear result</li>
</ul>
<h2>Find experience you already have</h2>
<p>Experience does not have to be a paid job with a W-2. Think about:</p>
<ul>
<li><strong>Volunteering:</strong> food banks, shelters, animal rescues, places of worship, community events</li>
<li><strong>Informal work:</strong> babysitting, pet sitting, lawn care, tutoring, helping in a family business</li>
<li><strong>School activities:</strong> student government, clubs, sports teams, school newspaper, theater</li>
<li><strong>Projects:</strong> a website you built, an event you organized, a fundraiser you ran</li>
<li><strong>Internships and job shadowing</strong></li>
</ul>
<p>Present each one like a job: a title, the organization, the dates and two or three bullet points.</p>
<div class="ex"><p><strong>Volunteer, Hillside Food Bank</strong>, Sep 2024 to present<br>- Sort and shelve donations every Saturday morning<br>- Greet visitors and help them through the distribution line<br>- Helped organize a holiday food drive with other volunteers</p></div>
<h2>Write strong bullet points without job experience</h2>
<p>Start each bullet with an action verb and add a detail when you can. Compare:</p>
<div class="ex ba"><p><span class="tag bad">Weak</span> Was on the soccer team.</p><p><span class="tag good">Better</span> Played varsity soccer for 3 seasons, attending practice 4 days a week while keeping a 3.4 GPA.</p></div>
<div class="ex ba"><p><span class="tag bad">Weak</span> Babysat.</p><p><span class="tag good">Better</span> Cared for two children after school, helping with homework and preparing snacks, for a family of neighbors over two years.</p></div>
<p>The details show commitment and responsibility, which is exactly what an employer wants to see. For ideas, see our list of <a href="{T}action-verbs-for-resume/">action verbs for your resume</a>.</p>
<h2>List skills that match the job</h2>
<p>Read the job posting and pick the skills you really have: customer service, cash handling, Microsoft Word, Google Docs, social media, a second language, typing, basic math. Add soft skills only if you can show them elsewhere on your resume. Our guide to <a href="{T}skills-for-resume/">skills for a resume</a> has more examples.</p>
<h2>Add a cover letter when you can</h2>
<p>A short cover letter is a great way to show motivation when your resume is short. Say why you want this job, what you have done that relates to it and when you are available. You can write one with the {CL}.</p>
<h2>Common mistakes to avoid</h2>
<ul>
<li>Writing "no experience" anywhere on the resume</li>
<li>Including personal details US employers do not need, such as your age, a photo, marital status or Social Security number</li>
<li>Using an unprofessional email address: create a simple one with your name</li>
<li>Adding filler to reach a full page</li>
<li>Forgetting to proofread: ask a teacher or a family member to read it</li>
</ul>
<h2>Frequently asked questions</h2>
<p><strong>Can I get a job with a resume that has no work experience?</strong><br>Yes. Many entry-level jobs are designed for people starting out. Show reliability, skills and motivation.</p>
<p><strong>Should I include high school if I am in college?</strong><br>Usually not, once you have started college, unless you are a first-year student with notable high school achievements.</p>
<p><strong>Should I list references on my resume?</strong><br>No. Prepare a separate list with a teacher, coach or volunteer supervisor, and give it when asked.</p>
<p>Want to see a finished resume? Browse our {EX}, many of which include tips for beginners.</p>
"""))

LOT.append(g("ats-friendly-resume", "How to Write an ATS-Friendly Resume",
"What an applicant tracking system is, how it reads your resume, and simple formatting and keyword rules to make sure your application reaches a human recruiter.",
f"""
<p>Many employers, especially medium and large companies, receive applications through an applicant tracking system (ATS). This software stores resumes, helps recruiters search them and often ranks or filters candidates. If the system cannot read your resume properly, a recruiter may never see your experience, even if you are a great fit.</p>
<p>The good news: an ATS-friendly resume is simply a clear, well-organized resume. This guide explains how these systems work and the rules that keep your resume readable. The Classic template in the {B} follows all of them.</p>
<h2>What an ATS does</h2>
<p>When you apply online, the ATS usually extracts the text from your resume and sorts it into fields: name, contact details, job titles, employers, dates, education and skills. Recruiters can then search those fields, for example for candidates with "forklift" and "inventory" in their resume. Some systems also compare resumes with the job posting and highlight the closest matches.</p>
<p>Systems differ, and recruiters still make the decisions. But two things clearly help: text the software can read, and words that match what the recruiter is searching for.</p>
<h2>Formatting rules for an ATS-friendly resume</h2>
<ul>
<li><strong>Use a simple, one-column layout.</strong> Some systems read multiple columns in the wrong order, mixing your dates and job titles.</li>
<li><strong>Use standard section headings</strong> such as "Summary," "Work Experience," "Education" and "Skills." Creative headings like "My Journey" may not be recognized.</li>
<li><strong>Keep text out of images, text boxes and graphics.</strong> Software often cannot read text inside them.</li>
<li><strong>Avoid tables for important information.</strong> Simple layouts are safer.</li>
<li><strong>Put contact details in the main body,</strong> not only in the header or footer area of a Word document, which some systems skip.</li>
<li><strong>Use a common font</strong> and regular bullet points.</li>
<li><strong>Write dates consistently,</strong> for example "Mar 2022 to Present" or "03/2022 to Present."</li>
<li><strong>Skip skill bars and rating graphics.</strong> They mean nothing to a computer.</li>
</ul>
<h2>PDF or Word?</h2>
<p>Most modern systems read text-based PDF files well, and PDF keeps your layout intact. But some employers ask specifically for a Word file. Follow the instructions in the posting. If none are given, a PDF created from a text document (not a scanned image) is a safe choice. The {B} lets you download both.</p>
<h2>Use the right keywords</h2>
<p>Keywords are the skills, tools, certifications and job titles that appear in the job posting. To find them:</p>
<ol>
<li>Copy the posting into a document and highlight the requirements.</li>
<li>Note the words that come up more than once.</li>
<li>Check which of them are true for you.</li>
<li>Use those exact words in your summary, experience and skills.</li>
</ol>
<p>If the posting says "accounts payable," write "accounts payable," not only "AP." If you are unsure, write both: "accounts payable (AP)." Read our guide to <a href="{T}skills-for-resume/">skills for a resume</a> for more help.</p>
<h2>Do not try to trick the system</h2>
<p>Some people hide keywords in white text or copy the whole job posting into their resume. Do not do this. Recruiters read the resumes the system shows them, and a resume stuffed with hidden or repeated words looks dishonest. The best strategy is honest keywords used naturally in real sentences:</p>
<div class="ex ba"><p><span class="tag bad">Weak</span> Inventory, inventory management, inventory control, stock, warehouse, inventory.</p><p><span class="tag good">Better</span> Managed inventory for a 20,000-item warehouse and ran weekly cycle counts in the inventory management system.</p></div>
<h2>Match your job title when it is honest</h2>
<p>Recruiters often search by job title. If your official title was unusual ("Customer Happiness Hero") but your job was customer support, you can write both: "Customer Support Representative (internal title: Customer Happiness Hero)." It keeps you honest and makes you findable.</p>
<h2>Check your resume before you send it</h2>
<p>A simple test: open your PDF, select all the text and paste it into a plain text editor. If the text comes out in a logical order, with your sections and dates readable, most systems will read it too. If it comes out jumbled, simplify the layout.</p>
<h2>An ATS-friendly resume is also human-friendly</h2>
<p>After the software, a person reads your resume, usually quickly. Everything that helps the ATS also helps them: clear headings, short bullet points, the most relevant information first. Design should support the content, not compete with it.</p>
<h2>Common mistakes to avoid</h2>
<ul>
<li>Two-column designs with the main experience in a sidebar</li>
<li>Important information in images or icons</li>
<li>Unusual section headings</li>
<li>Abbreviations without the full term</li>
<li>Sending the same resume to every job without adjusting keywords</li>
</ul>
<h2>Frequently asked questions</h2>
<p><strong>Do all companies use an ATS?</strong><br>No. Many small businesses read applications by email or in person. But following these rules never hurts, because a clear resume works everywhere.</p>
<p><strong>Can an ATS read colors and bold text?</strong><br>Generally yes, as long as the text itself is real text. Keep color for headings and accents, not for meaning.</p>
<p><strong>How long should an ATS-friendly resume be?</strong><br>Length matters less than clarity. See our guide on <a href="{T}how-long-should-a-resume-be/">how long a resume should be</a>.</p>
"""))

LOT.append(g("action-verbs-for-resume", "Action Verbs for Your Resume (By Skill)",
"A list of strong action verbs for your resume, organized by skill, with examples of how to use them in bullet points that show what you did and what changed.",
f"""
<p>The verbs you choose shape how a recruiter sees your experience. "Responsible for scheduling" sounds passive. "Scheduled" or "Coordinated" sounds like someone who gets things done. Starting each bullet point with a strong action verb makes your resume shorter, clearer and more convincing.</p>
<p>This guide gives you action verbs grouped by skill, with examples of complete bullet points. Use them in the {B} as you write your experience.</p>
<h2>Why action verbs matter</h2>
<ul>
<li><strong>They save space.</strong> "Managed a team of 8" is shorter than "I was responsible for managing a team of 8 people."</li>
<li><strong>They show ownership.</strong> They put you at the center of the action.</li>
<li><strong>They make results easier to see.</strong> A verb followed by an object and a result forms a clear, complete idea.</li>
</ul>
<h2>The basic formula</h2>
<p>A strong bullet point usually follows this pattern: <strong>action verb + what you did + result or detail</strong>.</p>
<div class="ex ba"><p><span class="tag bad">Weak</span> Responsible for answering customer emails.</p><p><span class="tag good">Better</span> Answered about 50 customer emails a day and resolved most issues without escalation.</p></div>
<p>Only use numbers you can explain. An honest estimate ("about 50") is fine; an invented figure is not.</p>
<h2>Verbs for leadership</h2>
<p>Led, managed, supervised, directed, coordinated, mentored, coached, trained, delegated, oversaw, guided, organized.</p>
<div class="ex"><p>Trained and mentored 6 new cashiers on register procedures and customer service standards.</p></div>
<h2>Verbs for communication</h2>
<p>Presented, explained, wrote, edited, negotiated, persuaded, informed, advised, consulted, corresponded, translated, collaborated.</p>
<div class="ex"><p>Explained insurance coverage options to patients by phone and helped them choose the right plan.</p></div>
<h2>Verbs for achievement and improvement</h2>
<p>Improved, increased, reduced, saved, streamlined, simplified, upgraded, modernized, accelerated, strengthened, exceeded, achieved.</p>
<div class="ex"><p>Reduced order picking errors by redesigning shelf labels with the warehouse team.</p></div>
<h2>Verbs for creation and initiative</h2>
<p>Created, designed, developed, built, launched, introduced, established, founded, initiated, produced, wrote, planned.</p>
<div class="ex"><p>Created an onboarding checklist now used for every new hire in the department.</p></div>
<h2>Verbs for organization and detail</h2>
<p>Organized, scheduled, coordinated, tracked, maintained, recorded, documented, processed, prepared, filed, monitored, updated.</p>
<div class="ex"><p>Scheduled appointments for 4 providers and kept the calendar free of conflicts.</p></div>
<h2>Verbs for problem solving and analysis</h2>
<p>Analyzed, identified, investigated, resolved, solved, diagnosed, evaluated, assessed, researched, tested, troubleshot, audited.</p>
<div class="ex"><p>Diagnosed and repaired electrical faults in commercial HVAC units.</p></div>
<h2>Verbs for helping and customer service</h2>
<p>Assisted, served, supported, helped, welcomed, cared for, resolved, responded, accommodated, guided, answered, advocated.</p>
<div class="ex"><p>Assisted residents with daily activities and responded quickly to call lights.</p></div>
<h2>Verbs for sales and growth</h2>
<p>Sold, generated, acquired, expanded, promoted, prospected, closed, converted, retained, upsold, marketed, partnered.</p>
<div class="ex"><p>Generated new leads by calling local businesses and booked product demos for the sales team.</p></div>
<h2>Verbs for technical work</h2>
<p>Installed, configured, programmed, automated, deployed, maintained, repaired, operated, assembled, calibrated, migrated, integrated.</p>
<div class="ex"><p>Configured laptops and user accounts for new employees and solved login issues by phone.</p></div>
<h2>Verbs for teaching and training</h2>
<p>Taught, instructed, tutored, educated, demonstrated, facilitated, adapted, assessed, encouraged, informed, clarified, enabled.</p>
<div class="ex"><p>Tutored middle school students in math twice a week and adapted lessons to each student's level.</p></div>
<h2>Verbs to use carefully</h2>
<ul>
<li><strong>"Responsible for"</strong> describes a duty, not an action. Replace it with what you actually did.</li>
<li><strong>"Helped with"</strong> can sound vague. Say what part you did: "Prepared," "Drafted," "Collected."</li>
<li><strong>"Worked on"</strong> says little. Did you build, test, design or fix?</li>
<li><strong>"Utilized"</strong> is a long word for "used." Simple words read faster.</li>
</ul>
<h2>Tips for using action verbs well</h2>
<ul>
<li><strong>Vary your verbs.</strong> Five bullet points starting with "Managed" look repetitive.</li>
<li><strong>Use the right tense.</strong> Present tense for your current job ("Manage"), past tense for previous jobs ("Managed").</li>
<li><strong>Do not exaggerate.</strong> If you assisted, write "Assisted," not "Led." Interviews reveal the truth.</li>
<li><strong>Put the most important bullet first</strong> under each job.</li>
</ul>
<h2>Frequently asked questions</h2>
<p><strong>Should every bullet start with an action verb?</strong><br>Almost always. It keeps your resume consistent and easy to scan.</p>
<p><strong>How many bullet points per job?</strong><br>Three to five for recent, relevant jobs; one or two for older or less relevant ones.</p>
<p><strong>Can I use the same verb twice?</strong><br>Yes, occasionally. Just avoid using it in every bullet of the same job.</p>
<p>See action verbs in real bullet points in our {EX}, or read <a href="{T}how-to-write-a-resume/">how to write a resume step by step</a>.</p>
"""))

LOT.append(g("how-long-should-a-resume-be", "How Long Should a Resume Be?",
"How long a resume should be in the US: when one page is enough, when two pages make sense, and how to cut your resume down without losing what matters.",
f"""
<p>It is one of the most common resume questions: one page or two? The honest answer is that length should follow relevance. A recruiter wants to find the information that matters for this job quickly. Every line that does not help hides the lines that do.</p>
<p>This guide gives you simple rules for US resumes and practical ways to cut or expand yours. The {B} shows you live how your resume fits on the page.</p>
<h2>The general rule</h2>
<ul>
<li><strong>One page</strong> for students, recent graduates and most people with less than about ten years of experience.</li>
<li><strong>Two pages</strong> for experienced professionals with a long, relevant career, managers, and technical roles with many projects or certifications.</li>
<li><strong>More than two pages</strong> mainly for specific documents such as academic CVs and some federal government applications, which have their own rules.</li>
</ul>
<p>These are guidelines, not laws. A strong two-page resume beats a cramped one-page resume in tiny font. But a one-page resume that says everything important is usually the best choice.</p>
<h2>Resume vs. CV in the US</h2>
<p>In the United States, a <strong>resume</strong> is a short summary of your experience for most jobs. A <strong>CV</strong> (curriculum vitae) is a longer, complete record used mainly in academia, research and medicine, listing publications, presentations and teaching. If you apply to a regular job, the employer expects a resume.</p>
<h2>When one page is right</h2>
<p>One page is ideal when:</p>
<ul>
<li>You are applying for your first job or an internship</li>
<li>You have a few years of experience in one field</li>
<li>You are changing careers and only part of your past is relevant</li>
<li>The job is entry-level or hourly</li>
</ul>
<h2>When two pages make sense</h2>
<p>Two pages are reasonable when:</p>
<ul>
<li>You have many years of experience that is directly related to the job</li>
<li>You held several roles with different responsibilities that all matter</li>
<li>The job requires licenses, certifications, projects or technical skills you need to list</li>
</ul>
<p>If you use two pages, put your name on the second page, and make sure the first page contains your strongest points. Some readers never turn the page.</p>
<h2>How to cut your resume to one page</h2>
<ol>
<li><strong>Remove old or unrelated jobs.</strong> You do not need every job you have held. Focus on roughly the last ten to fifteen years, or the jobs relevant to this application.</li>
<li><strong>Shorten older jobs.</strong> Keep one or two bullet points for jobs that are older or less relevant.</li>
<li><strong>Cut duties everyone has.</strong> "Answered phones" under a receptionist job adds little. Focus on what made your work stand out.</li>
<li><strong>Tighten your sentences.</strong> Remove "I," "responsible for" and filler words.</li>
<li><strong>Trim the skills list</strong> to the ones that match the job.</li>
<li><strong>Remove "References available upon request."</strong> It is understood.</li>
<li><strong>Adjust margins and spacing slightly,</strong> but keep a readable font size and enough white space.</li>
</ol>
<div class="ex ba"><p><span class="tag bad">Weak</span> I was responsible for the daily management of the store's inventory, which included counting stock and placing orders with our suppliers when needed.</p><p><span class="tag good">Better</span> Managed daily inventory and placed supplier orders.</p></div>
<h2>How to fill a resume that looks too short</h2>
<p>If your resume looks empty, the answer is not a bigger font. Add real content:</p>
<ul>
<li>A short summary at the top</li>
<li>More detailed bullet points with tools, numbers and results</li>
<li>Volunteer work, projects, internships and activities</li>
<li>Relevant classes, certifications or training</li>
<li>Languages and technical skills</li>
</ul>
<p>Our guide to <a href="{T}resume-with-no-experience/">writing a resume with no experience</a> has many ideas.</p>
<h2>How far back should your resume go?</h2>
<p>Many recruiters focus on the last ten to fifteen years. Older experience can go in a short "Earlier experience" line without details, or be left out if it is not relevant. This also keeps the focus on your current skills.</p>
<h2>What not to include</h2>
<p>US resumes usually leave out personal details that are not needed for the job: your photo, date of birth, marital status, Social Security number and full street address (city and state are enough). Removing them saves space and avoids sharing information employers do not need.</p>
<h2>Frequently asked questions</h2>
<p><strong>Is a one-page resume always better?</strong><br>Not always. It is better when it includes everything important. If cutting to one page means removing key experience, use two.</p>
<p><strong>Do recruiters read the second page?</strong><br>Many do if the first page interests them. That is why your best information belongs on page one.</p>
<p><strong>What size paper should a US resume use?</strong><br>US Letter, 8.5 by 11 inches. See our guide on <a href="{T}resume-format/">resume formats</a> for layout tips.</p>
"""))

LOT.append(g("resume-format", "Resume Format: Chronological, Functional or Combination?",
"The three resume formats explained, when to use each one, and layout rules for US resumes: fonts, margins, sections and file type.",
f"""
<p>"Resume format" can mean two things: the way you organize your experience (chronological, functional or combination) and the way your resume looks on the page (fonts, margins, sections, file type). Both matter. The right structure puts your best qualifications forward, and the right layout makes them easy to read.</p>
<p>This guide covers both. The templates in the {B} already follow the layout rules below.</p>
<h2>The three main resume formats</h2>
<h3>1. Reverse-chronological</h3>
<p>Your work experience is listed from the most recent job to the oldest, with dates. It is the most common format in the US and the one recruiters expect.</p>
<p><strong>Best for:</strong> most job seekers, especially people with steady experience in one field or a clear career progression.</p>
<p><strong>Advantages:</strong> easy to scan, shows growth over time, read well by applicant tracking systems.</p>
<h3>2. Functional (skills-based)</h3>
<p>Your experience is grouped by skill areas, such as "Customer Service" or "Project Management," with a short list of employers and few or no details under each job.</p>
<p><strong>Best for:</strong> rare situations, for example very scattered experience.</p>
<p><strong>Disadvantages:</strong> many recruiters distrust it, because it can look like you are hiding gaps or a lack of experience. It also makes it hard to see what you did in each job, and some tracking systems handle it poorly.</p>
<h3>3. Combination (hybrid)</h3>
<p>A strong skills or qualifications section at the top, followed by a reverse-chronological work history.</p>
<p><strong>Best for:</strong> career changers, people with transferable skills, and experienced professionals who want to highlight key strengths first.</p>
<p><strong>Advantages:</strong> shows your skills right away while keeping the work history recruiters want.</p>
<h2>Which format should you choose?</h2>
<ul>
<li><strong>Steady experience in your field:</strong> reverse-chronological.</li>
<li><strong>Changing careers:</strong> combination, with a skills section that connects your past to the new job.</li>
<li><strong>First job:</strong> reverse-chronological, with education and projects before work experience. See <a href="{T}resume-with-no-experience/">resume with no experience</a>.</li>
<li><strong>Gaps in your history:</strong> usually still chronological, with an honest note. See <a href="{T}employment-gap-on-resume/">how to explain an employment gap</a>.</li>
</ul>
<p>When in doubt, choose reverse-chronological. It is the safest choice.</p>
<h2>Standard resume sections</h2>
<ol>
<li><strong>Header:</strong> name, phone, email, city and state, and a LinkedIn or portfolio link if useful</li>
<li><strong>Summary:</strong> two to four lines (see <a href="{T}resume-summary-examples/">summary examples</a>)</li>
<li><strong>Work experience:</strong> job title, employer, city, dates and bullet points</li>
<li><strong>Education:</strong> degree, school, graduation date</li>
<li><strong>Skills:</strong> six to ten relevant skills</li>
<li><strong>Optional:</strong> certifications, licenses, languages, volunteer work, projects</li>
</ol>
<h2>Layout rules for a US resume</h2>
<ul>
<li><strong>Paper size:</strong> US Letter (8.5 by 11 inches), not A4.</li>
<li><strong>Margins:</strong> around half an inch to one inch on each side.</li>
<li><strong>Font:</strong> a clean, common font. Body text usually between 10 and 12 points, your name larger.</li>
<li><strong>Headings:</strong> bold or slightly larger, so sections are easy to find.</li>
<li><strong>Bullet points:</strong> short, starting with action verbs. See our <a href="{T}action-verbs-for-resume/">action verbs list</a>.</li>
<li><strong>Dates:</strong> aligned and in the same style everywhere.</li>
<li><strong>Color:</strong> optional and subtle. One accent color for headings is enough.</li>
<li><strong>No photo:</strong> US employers generally do not expect or want one.</li>
</ul>
<h2>PDF or Word file?</h2>
<p>A PDF keeps your layout exactly as you designed it on any device, so it is a good default. Some employers or recruiting agencies prefer Word files because they can edit them. Always follow the instructions in the job posting. The {B} lets you download your resume in both formats, and we also offer <a href="/en/resume-template-word/">free Word resume templates</a>.</p>
<h2>How to name your file</h2>
<p>Use your name and the document type: "Maria-Lopez-Resume.pdf." Avoid names like "resume_final_v3.pdf," which look careless when they reach a recruiter.</p>
<h2>Common formatting mistakes</h2>
<ul>
<li>Font too small to fit more content</li>
<li>Inconsistent dates, fonts or bullet styles</li>
<li>Busy designs with icons, graphics and skill bars</li>
<li>Long paragraphs instead of bullet points</li>
<li>A4 size when applying to US employers</li>
</ul>
<h2>Frequently asked questions</h2>
<p><strong>Is the functional resume a bad idea?</strong><br>It is not forbidden, but many recruiters prefer to see where and when you did what. A combination resume usually gives you the same benefits with fewer risks.</p>
<p><strong>Can I use a creative design?</strong><br>For design jobs, a portfolio shows your creativity better. For most jobs, a clean design is safer. See our guide on <a href="{T}ats-friendly-resume/">ATS-friendly resumes</a>.</p>
<p><strong>How long should my resume be?</strong><br>Usually one page. Read <a href="{T}how-long-should-a-resume-be/">how long a resume should be</a>.</p>
"""))

LOT.append(g("how-to-follow-up-after-a-job-application", "How to Follow Up After a Job Application",
"When and how to follow up after applying for a job: how long to wait, what to write in your email or say on the phone, and examples you can adapt.",
f"""
<p>You sent your application and now you wait. Should you contact the employer, or will that annoy them? A polite, well-timed follow-up can show your interest, bring your application back to the top of the pile and sometimes get you an answer faster. The key is to follow up once or twice, at the right moment, with a short and professional message.</p>
<p>This guide explains when to follow up, how to do it and what to write, with examples you can adapt.</p>
<h2>Before you follow up</h2>
<ul>
<li><strong>Read the job posting again.</strong> Some say "no calls or emails" or give a timeline for decisions. Respect it.</li>
<li><strong>Check your email and spam folder.</strong> The company may already have answered.</li>
<li><strong>Find the right contact.</strong> A recruiter's or hiring manager's name may be in the posting, the confirmation email or the company's website.</li>
</ul>
<h2>How long should you wait?</h2>
<p>A common practice is to wait about one to two weeks after applying before you follow up, unless the posting gives a date. If the deadline for applications has not passed yet, wait until it has. Hiring takes time, and recruiters often review applications in batches.</p>
<h2>Email or phone?</h2>
<p><strong>Email is usually best.</strong> It lets the recruiter answer when they have time, and it leaves a written record. A phone call can work for small businesses, local jobs or when you applied in person, but keep it short and be ready to leave a clear voicemail.</p>
<h2>What to write in a follow-up email</h2>
<p>Keep it short: four to six sentences. Include:</p>
<ol>
<li>The job title and when you applied</li>
<li>A sentence restating your interest</li>
<li>One reason you are a good fit</li>
<li>A polite question about the timeline or next steps</li>
<li>Thanks and your contact details</li>
</ol>
<h3>Example: follow-up after applying</h3>
<div class="ex"><p><strong>Subject:</strong> Following up on my application for Office Coordinator<br><br>Dear Ms. Carter,<br><br>I applied for the Office Coordinator position on March 3 and wanted to follow up on my application. I remain very interested in the role and believe my four years of experience managing schedules and office operations would help your team.<br><br>Could you share where you are in the hiring process? I would be glad to provide any additional information.<br><br>Thank you for your time.<br>Best regards,<br>Daniel Kim<br>(555) 010-2244</p></div>
<h3>Example: second follow-up</h3>
<p>If you get no answer after another week or two, you can send one last, shorter message:</p>
<div class="ex"><p><strong>Subject:</strong> Office Coordinator application<br><br>Dear Ms. Carter,<br><br>I wanted to check in once more about the Office Coordinator position. I am still very interested and available for an interview at your convenience. Thank you again for considering my application.<br><br>Best regards,<br>Daniel Kim</p></div>
<p>After that, move on. Continuing to send messages can hurt your chances.</p>
<h2>What to say on the phone</h2>
<div class="ex"><p>"Hello, my name is Daniel Kim. I applied for the Office Coordinator position on March 3, and I am calling to follow up. I am very interested in the role. Could you tell me if the position is still open and what the next steps are?"</p></div>
<p>If you reach voicemail, say your name, the job, your phone number twice and thank them. Keep it under thirty seconds.</p>
<h2>Following up after an interview</h2>
<p>After an interview, send a thank-you email within about a day. It is a separate message from an application follow-up. Our <a href="/en/thank-you-email-after-interview/">thank-you email generator</a> helps you write one in a minute. If the interviewer gave a decision date and it passes, a polite check-in a few days later is appropriate.</p>
<h2>What not to do</h2>
<ul>
<li>Follow up the day after you apply</li>
<li>Send more than two follow-ups for the same application</li>
<li>Sound impatient or demanding ("I have not heard back, why?")</li>
<li>Contact many different people at the company at once</li>
<li>Show up in person without an invitation, unless the business works that way (some local shops do)</li>
</ul>
<h2>Use the wait productively</h2>
<p>While you wait, keep applying. Job searching is a numbers game, and one application should never stop the others. Keep a simple list of where you applied, on what date and when to follow up. Each new application is also a chance to improve your resume: adjust your <a href="{T}resume-summary-examples/">summary</a> and keywords for each job.</p>
<h2>Frequently asked questions</h2>
<p><strong>Will following up hurt my chances?</strong><br>A polite, well-timed follow-up rarely hurts. Repeated or pushy messages can.</p>
<p><strong>What if I applied through a job board?</strong><br>Look for the company's recruiter on their website or professional networks. If you cannot find a contact, it is fine to wait.</p>
<p><strong>What if they say I was not selected?</strong><br>Reply briefly to thank them and ask to be considered for future openings. It leaves a good impression.</p>
"""))

LOT.append(g("employment-gap-on-resume", "How to Explain an Employment Gap on Your Resume",
"How to handle a gap in your work history on your resume, in your cover letter and in interviews, with honest examples for caregiving, health, study, layoffs and more.",
f"""
<p>Gaps in a work history are very common. People take time off to raise children, care for a family member, recover from an illness, study, move, travel or look for work after a layoff. A gap does not automatically hurt your chances. What matters is how you present it: briefly, honestly and with a focus on what you can do now.</p>
<p>This guide explains how to handle a gap on your resume, in your cover letter and in an interview. The {B} makes it easy to add a short line for a gap.</p>
<h2>Do you need to explain your gap?</h2>
<ul>
<li><strong>Short gaps</strong> of a few months between jobs are normal. You usually do not need to explain them on the resume.</li>
<li><strong>Older gaps,</strong> many years ago, matter less. You may not need to mention them at all if they fall outside the period your resume covers.</li>
<li><strong>Longer, recent gaps</strong> are worth a short explanation, so the recruiter does not have to guess.</li>
</ul>
<h2>Option 1: Add a short line in your work history</h2>
<p>You can list the gap like a position, with dates and a brief, neutral description:</p>
<div class="ex"><p><strong>Career break, family care</strong>, Jan 2022 to Aug 2024<br>Full-time care for a family member. Kept skills current with an online bookkeeping course.</p></div>
<div class="ex"><p><strong>Full-time student</strong>, Sep 2023 to May 2025<br>Completed an Associate Degree in Business Administration.</p></div>
<p>You do not have to share private details, such as a medical condition. "Health and recovery, now fully available for work" or simply "Career break" is enough.</p>
<h2>Option 2: Show what you did during the gap</h2>
<p>If you did anything useful during your time away, it can fill the gap with real experience:</p>
<ul>
<li>Courses, certifications or a degree</li>
<li>Volunteer work</li>
<li>Freelance, temporary or part-time work</li>
<li>Helping in a family business</li>
<li>Personal projects with concrete results</li>
</ul>
<div class="ex"><p><strong>Freelance Bookkeeper</strong>, Mar 2023 to Present<br>- Manage monthly bookkeeping for 3 small local businesses<br>- Prepare invoices and reconcile bank statements in QuickBooks</p></div>
<h2>Option 3: Use years only (with care)</h2>
<p>Some people write dates with years only ("2019 to 2022") to make short gaps less visible. This is common, but use it consistently and do not use it to hide a long gap: recruiters notice, and it can raise more questions than an honest line.</p>
<h2>Never invent a job</h2>
<p>Do not stretch dates or create a position to cover a gap. Employers can verify employment history, and a false statement can cost you the job, even after you are hired. Honesty is both the ethical choice and the safest one.</p>
<h2>Explaining a gap in your cover letter</h2>
<p>A cover letter is a good place for one or two sentences that explain the gap and turn the focus to the future.</p>
<div class="ex"><p>After two years caring for a family member, I am returning to work full time and excited to bring my six years of administrative experience back to a busy office. During my break, I completed an online course in Excel to keep my skills current.</p></div>
<p>Keep it short and positive. Do not apologize. You can write your letter with the {CL}.</p>
<h2>Explaining a gap in an interview</h2>
<p>Prepare a short, calm answer, about thirty seconds, with three parts:</p>
<ol>
<li><strong>What happened,</strong> in one sentence</li>
<li><strong>What you did</strong> to stay sharp, if anything</li>
<li><strong>Why you are ready now</strong> and interested in this job</li>
</ol>
<div class="ex"><p>"I was laid off when my company closed its local office. I used the time to complete a project management certificate and did some volunteer work organizing events. Now I am ready to bring that experience to a full-time role like this one."</p></div>
<p>Practice it out loud so it sounds natural, not defensive.</p>
<h2>Examples by situation</h2>
<ul>
<li><strong>Layoff:</strong> "Position eliminated due to company restructuring." Layoffs are common and not a personal failure.</li>
<li><strong>Parenting:</strong> "Career break to raise my children, now returning to work full time."</li>
<li><strong>Health:</strong> "Took time off for health reasons, now fully ready to return to work." You do not need to say more.</li>
<li><strong>Study:</strong> list the program in your education section with the dates.</li>
<li><strong>Relocation:</strong> "Relocated to Denver and searched for a role close to my new home."</li>
<li><strong>Travel:</strong> mention it briefly and, if relevant, any languages or skills you developed.</li>
</ul>
<h2>Make the rest of your resume strong</h2>
<p>The best answer to a gap is a resume that shows clearly what you can do. Write a strong <a href="{T}resume-summary-examples/">summary</a>, list current <a href="{T}skills-for-resume/">skills</a>, and use a combination format if your skills are more recent than your last job. See our guide to <a href="{T}resume-format/">resume formats</a>.</p>
<h2>Frequently asked questions</h2>
<p><strong>Will a gap stop me from getting hired?</strong><br>Not necessarily. Many hiring managers have gaps themselves. A clear, honest explanation and current skills usually matter more.</p>
<p><strong>Should I mention a gap if no one asks?</strong><br>On the resume, a short line helps for long recent gaps. In an interview, answer if it comes up, briefly.</p>
<p><strong>Can I use a functional resume to hide a gap?</strong><br>It may draw more attention to it. A chronological or combination resume with an honest line is usually better.</p>
"""))

# Sections complémentaires (pour dépasser 1 000 mots), insérées avant la FAQ
_PLUS = {
"skills-for-resume": """<h2>How to describe your level honestly</h2>
<p>Recruiters appreciate precision. If you used a tool once in a class, do not present it like a daily skill. A simple way to stay accurate is to think about what you could do in your first week on the job without help. Those are your strong skills. Things you could do with a little practice can still appear, especially if the posting lists them as "nice to have," but they should not lead your list.</p>
<p>For languages, use common levels: native, fluent, professional working proficiency, conversational or basic. For software, describe what you do with it rather than giving a score. "Excel: formulas, pivot tables, charts" tells a hiring manager far more than five stars.</p>
<h2>Keep a master list of your skills</h2>
<p>Write a master list of every skill, tool and certification you have, with a short example of when you used each one. Before each application, pick the six to ten that match the posting best. This saves time, keeps you honest and helps you prepare for interview questions, because each skill on your resume already has a story behind it.</p>""",
"how-to-write-a-cover-letter": """<h2>A quick checklist before you send it</h2>
<ul>
<li>The job title and the company name are correct everywhere.</li>
<li>The greeting uses the right name and spelling, or "Dear Hiring Manager."</li>
<li>The first paragraph says which job you want and why you fit.</li>
<li>The middle gives at least one concrete example.</li>
<li>The letter fits well within one page.</li>
<li>Your contact details match your resume.</li>
</ul>""",
"resume-with-no-experience": """<h2>A sample structure for a first resume</h2>
<div class="ex"><p><strong>Taylor Brooks</strong><br>taylor.brooks@example.com, (555) 010-4471, Columbus, OH<br><br><strong>Summary</strong><br>Reliable high school graduate with volunteer and babysitting experience. Friendly, punctual and comfortable with cash and basic computer tools. Looking for a full-time retail or front desk position.<br><br><strong>Education</strong><br>High School Diploma, Westview High School, Columbus, OH, 2025. GPA 3.3. Member of the student council.<br><br><strong>Experience</strong><br>Volunteer, Eastside Community Center, 2023 to 2025<br>- Welcomed visitors at the front desk and answered questions<br>- Helped organize two holiday events for local families<br><br><strong>Skills</strong><br>Customer service, cash handling, Google Docs, Microsoft Word, Spanish (conversational)</p></div>
<h2>Prepare for the interview at the same time</h2>
<p>Every line on your resume can become an interview question. For each experience you list, prepare one short story: a situation, what you did and what happened. "Tell me about a time you worked in a team" is much easier to answer when you already know you will talk about the food drive you helped organize. Practicing these stories out loud will make you more confident than any amount of resume polish.</p>""",
"ats-friendly-resume": """<h2>A simple ATS-friendly structure</h2>
<div class="ex"><p><strong>Name</strong><br>Phone, email, city and state, LinkedIn<br><br><strong>Summary</strong><br>Two to four lines with your title, experience and main skills.<br><br><strong>Work Experience</strong><br>Job Title, Company, City, State, Month Year to Month Year<br>- Bullet point starting with an action verb<br>- Bullet point with a tool, number or result<br><br><strong>Education</strong><br>Degree, School, City, State, Year<br><br><strong>Skills</strong><br>Skill one, skill two, skill three</p></div>
<p>This plain structure may look modest, but it is exactly what tracking systems and busy recruiters read best. You can still add a touch of color to headings and choose a clean font: clarity and style are not opposites.</p>
<h2>Tailor without starting over</h2>
<p>Keep one master resume and make a copy for each application. In each copy, adjust three things: your summary, the order of your skills and one or two bullet points that match the posting's main requirements. This takes a few minutes and keeps your keywords aligned with each job without rewriting everything.</p>""",
"action-verbs-for-resume": """<h2>Turn duties into achievements</h2>
<p>Many resumes list what the job required instead of what the person actually did. To turn a duty into an achievement, ask yourself three questions about each bullet point: How much or how often? How well? What changed because of my work?</p>
<div class="ex ba"><p><span class="tag bad">Weak</span> Responsible for training new employees.</p><p><span class="tag good">Better</span> Trained 12 new employees on safety and register procedures during my first year as shift lead.</p></div>
<div class="ex ba"><p><span class="tag bad">Weak</span> Handled customer complaints.</p><p><span class="tag good">Better</span> Resolved customer complaints at the service desk, often turning upset shoppers into returning customers.</p></div>
<div class="ex ba"><p><span class="tag bad">Weak</span> Worked on the company newsletter.</p><p><span class="tag good">Better</span> Wrote and edited a monthly newsletter sent to all employees, gathering updates from five departments.</p></div>
<p>Not every bullet needs a number. A clear verb, a specific object and a short detail are often enough to show what you contributed. What matters is that a recruiter can picture you doing the work.</p>
<h2>Match verbs to the job you want</h2>
<p>Read the job posting and notice its verbs. A posting that says "coordinate," "schedule" and "support" is looking for someone organized and helpful; one that says "lead," "drive" and "own" wants initiative. When your real experience fits, choose verbs that echo the posting. It makes the connection between your past and their needs easier to see.</p>""",
"how-long-should-a-resume-be": """<h2>A quick test for every line</h2>
<p>Read your resume line by line and ask: "Would the hiring manager for this job miss this if I removed it?" If the answer is no, cut it. Lines that usually fail this test include duties that everyone in the role performs, hobbies unrelated to the job, very old positions and long lists of soft skills. Lines that usually pass include results, certifications, tools named in the posting and experience close to the job.</p>
<h2>Length by situation</h2>
<ul>
<li><strong>Student or first job:</strong> one page, often less than full, and that is fine.</li>
<li><strong>Two to ten years of experience:</strong> one page, sometimes a short second page if every line is relevant.</li>
<li><strong>Ten years or more:</strong> one or two pages, focusing on the last ten to fifteen years.</li>
<li><strong>Career changer:</strong> one page, with a skills section that connects your past to the new field.</li>
<li><strong>Academic, research or medical positions:</strong> a CV, which can be much longer.</li>
</ul>
<p>Whatever the length, your first third of a page should tell the recruiter who you are and why you fit. That is the part almost everyone reads.</p>""",
"resume-format": """<h2>Example of a combination resume outline</h2>
<div class="ex"><p><strong>Summary</strong><br>Retail manager moving into human resources, with 7 years of hiring and training experience.<br><br><strong>Key Qualifications</strong><br>- Recruiting and interviewing: hired more than 40 employees<br>- Training: created onboarding checklists for new staff<br>- Scheduling and employee relations: managed schedules for a team of 20<br><br><strong>Work Experience</strong><br>Store Manager, Lakeside Home Goods, Dallas, TX, 2019 to Present<br>Assistant Manager, Lakeside Home Goods, Dallas, TX, 2016 to 2019<br><br><strong>Education and Training</strong><br>HR Fundamentals Certificate, 2025</p></div>
<p>The qualifications section shows the recruiter at once why a retail manager could succeed in HR, while the work history still gives them the dates and employers they expect.</p>
<h2>Keep the same format everywhere</h2>
<p>Whatever structure you choose, consistency is what makes a resume look professional. Use the same date style, the same bullet symbol, the same order of information for each job (title, company, city, dates) and the same spacing between sections. Small inconsistencies are among the first things a careful reader notices.</p>""",
"how-to-follow-up-after-a-job-application": """<h2>Follow-up subject lines that work</h2>
<p>Your subject line should make the purpose clear in a glance, so the recruiter can find your application quickly:</p>
<ul>
<li>Following up on my application for [Job Title]</li>
<li>[Job Title] application, [Your Name]</li>
<li>Checking in on the [Job Title] position</li>
</ul>
<p>Avoid vague subjects such as "Hello" or "Question," and do not write in all capital letters.</p>
<h2>Keep track of your applications</h2>
<p>When you apply to many jobs, it is easy to lose track. Keep a simple list with the company, the job title, the date you applied, the contact person and the date of your next follow-up. Update it every time you send a message or get an answer. This keeps your follow-ups well timed and saves you from writing twice to the same person by mistake.</p>""",
"employment-gap-on-resume": """<h2>Returning after a long break</h2>
<p>If your gap lasted several years, a few steps can make your return easier. Refresh one or two key skills with a short course and add it to your resume. Reconnect with former colleagues and managers: they may know of openings or agree to be references. Consider temporary, part-time or volunteer work as a bridge back into a regular schedule. Each of these gives you something recent and concrete to talk about.</p>""",
}

for _x in LOT:
    _p = _PLUS.get(_x["slug"])
    if _p:
        _i = _x["body"].find("<h2>Frequently asked questions</h2>")
        _x["body"] = _x["body"][:_i] + _p + "\n" + _x["body"][_i:] if _i > 0 else _x["body"] + _p
