/**
 * data.js
 * -----------------------------------------------------------------------
 * Single source of truth for all static content in CyberShield.
 * Keeping content separate from rendering logic means a supervisor (or
 * you) can update a lesson, quiz question, or glossary term here without
 * touching any DOM code. Every other module reads from this file.
 * -----------------------------------------------------------------------
 */

// ---------------------------------------------------------------------
// 1. LEARNING CENTER — 12 structured lessons
// ---------------------------------------------------------------------
const LESSONS = [
  {
    id: "intro",
    title: "Introduction to Cybersecurity",
    icon: "shield",
    summary: "What cybersecurity actually protects, and why it matters to you personally.",
    explanation: "Cybersecurity is the practice of protecting devices, accounts, networks, and data from unauthorized access, damage, or theft. It is not just an IT department's job — every person who uses a phone, email account, or computer is a potential target and a potential defender. Most successful attacks don't rely on advanced hacking; they rely on a person clicking the wrong link, reusing a weak password, or trusting a message that looks legitimate.",
    example: "In 2020, attackers gained access to a company's internal Slack by tricking an employee with a fake IT support call, then used that access to compromise dozens of high-profile Twitter accounts — no advanced malware required, just social manipulation.",
    warningSigns: [
      "Assuming 'I'm not important enough to be targeted'",
      "Using the same password across multiple accounts",
      "Ignoring software update notifications",
      "Clicking links or attachments without checking the source"
    ],
    protection: [
      "Treat every account as a target, regardless of its perceived value",
      "Use a password manager and unique passwords per site",
      "Keep operating systems and apps updated",
      "Pause before clicking — verify before you trust"
    ],
    takeaway: "Most breaches exploit human habits, not just technical flaws. Awareness is your first line of defense."
  },
  {
    id: "phishing",
    title: "Phishing",
    icon: "mail-warning",
    summary: "How attackers impersonate trusted sources to steal credentials or money.",
    explanation: "Phishing is a social engineering attack where someone impersonates a trusted entity — a bank, a coworker, a delivery service — to trick you into revealing sensitive information, clicking a malicious link, or transferring money. It is the most common entry point for data breaches because it targets people, not software.",
    example: "An employee receives an email that appears to be from their company's payroll system, asking them to 'confirm their direct deposit details' through a linked form. The link leads to a fake login page that captures the entered credentials.",
    warningSigns: [
      "Urgent or threatening language ('Your account will be suspended in 24 hours')",
      "Sender address that looks almost right but isn't (e.g. paypa1-support.com)",
      "Generic greetings like 'Dear Customer' instead of your name",
      "Requests for passwords, codes, or payment through unusual channels",
      "Links that don't match the text shown when you hover over them"
    ],
    protection: [
      "Never click links in unexpected emails — navigate to the site directly",
      "Verify requests for sensitive info through a separate, known channel",
      "Check the actual sender address, not just the display name",
      "Enable spam/phishing filters provided by your email service"
    ],
    takeaway: "If a message creates urgency and asks you to act on a link or attachment, slow down and verify independently."
  },
  {
    id: "social-engineering",
    title: "Social Engineering",
    icon: "users",
    summary: "Manipulating human psychology instead of hacking systems.",
    explanation: "Social engineering is the broader category of manipulation tactics that phishing belongs to. It exploits trust, authority, fear, curiosity, or helpfulness to get people to bypass normal security practices — for example, holding a door for a stranger into a secure building, or giving a 'technician' remote access to a computer.",
    example: "A caller claiming to be from 'corporate IT' asks an employee to install a remote-access tool to 'fix a security issue.' The employee, wanting to be helpful and avoid trouble, complies — giving the attacker full access to the machine.",
    warningSigns: [
      "Unsolicited contact claiming authority (IT, HR, law enforcement, executives)",
      "Pressure to bypass normal verification steps",
      "Requests that appeal to fear, urgency, or flattery",
      "Someone asking for physical access or remote-control software"
    ],
    protection: [
      "Verify identity through official channels before granting access or information",
      "Follow your organization's verification procedures even under pressure",
      "Be cautious with information shared publicly on social media — attackers use it to sound credible",
      "It's always acceptable to say 'let me confirm and call you back'"
    ],
    takeaway: "Attackers target trust and urgency, not just technology. A pause to verify is a legitimate security action."
  },
  {
    id: "passwords",
    title: "Password Security",
    icon: "key",
    summary: "Why length and uniqueness matter more than complexity tricks.",
    explanation: "Passwords remain the primary lock on most accounts, yet they're often the weakest point. Short, reused, or predictable passwords can be cracked or 'stuffed' (tried across many sites) within minutes using leaked password databases and automated tools.",
    example: "A password like 'Summer2023!' meets many complexity rules but is highly predictable — it follows a common pattern attackers already test first (season + year + symbol).",
    warningSigns: [
      "Reusing the same password across multiple accounts",
      "Using personal information (birthdays, pet names) in passwords",
      "Passwords under 12 characters",
      "Storing passwords in plain text notes or spreadsheets"
    ],
    protection: [
      "Use a unique, long passphrase (12+ characters) for every account",
      "Use a reputable password manager to generate and store passwords",
      "Enable multi-factor authentication wherever available",
      "Change passwords immediately if a service reports a breach"
    ],
    takeaway: "Length and uniqueness beat complexity. A long random passphrase stored in a password manager is far stronger than a short 'clever' password reused everywhere."
  },
  {
    id: "malware",
    title: "Malware",
    icon: "bug",
    summary: "Software designed to damage, disrupt, or spy on your devices.",
    explanation: "Malware ('malicious software') is any program designed to harm a device, steal data, or give an attacker unauthorized control. This includes viruses, spyware, trojans, adware, and worms. It typically spreads through infected downloads, malicious attachments, compromised websites, or infected USB drives.",
    example: "A user downloads a 'free' version of paid software from an unofficial site. The installer secretly bundles spyware that logs keystrokes, including banking passwords typed weeks later.",
    warningSigns: [
      "Sudden slow performance or crashing",
      "Unexpected pop-ups or new browser toolbars",
      "Programs you don't remember installing",
      "Antivirus software being disabled without your action"
    ],
    protection: [
      "Only download software from official sources or verified app stores",
      "Keep antivirus/anti-malware software active and updated",
      "Avoid pirated software and cracked applications",
      "Scan external drives before opening files from them"
    ],
    takeaway: "Malware usually needs your action to install — cautious downloading habits prevent the majority of infections."
  },
  {
    id: "ransomware",
    title: "Ransomware",
    icon: "lock",
    summary: "Malware that encrypts your files and demands payment for their return.",
    explanation: "Ransomware is a type of malware that encrypts a victim's files or locks them out of their system, then demands payment (often in cryptocurrency) for a decryption key. It has become one of the most financially damaging cyber threats to individuals, hospitals, and businesses alike, and paying does not guarantee recovery.",
    example: "A hospital's administrative network is infected through a phishing email opened by staff. Patient record systems are encrypted, forcing the hospital to revert to paper records for days while investigating and restoring from backups.",
    warningSigns: [
      "Files suddenly renamed with unusual extensions",
      "A ransom note appearing as a text file or desktop wallpaper change",
      "Inability to open previously accessible files",
      "Unusual spikes in disk activity as files are encrypted"
    ],
    protection: [
      "Maintain regular, offline (disconnected) backups of important data",
      "Keep systems and software patched to close known vulnerabilities",
      "Don't open unexpected attachments, even from known contacts",
      "Segment networks so one infected device can't spread everywhere"
    ],
    takeaway: "Backups are your best defense — if your data is safely backed up offline, ransomware loses most of its leverage."
  },
  {
    id: "2fa",
    title: "Two-Factor Authentication",
    icon: "shield-check",
    summary: "Adding a second lock that a stolen password alone can't open.",
    explanation: "Two-factor authentication (2FA), or multi-factor authentication (MFA), requires a second form of verification beyond your password — such as a code from an app, a text message, a hardware key, or a fingerprint. Even if your password is stolen, 2FA can stop an attacker from logging in.",
    example: "An attacker obtains a user's email password from a leaked database. When they attempt to log in, the account requires a one-time code sent to the user's authenticator app, which the attacker doesn't have — the login attempt fails and the user is alerted.",
    warningSigns: [
      "Receiving unexpected 2FA codes you didn't request (a sign someone has your password)",
      "A service offering only SMS-based 2FA, which is more vulnerable to SIM-swap attacks",
      "Reusing backup codes without storing them securely",
      "Disabling 2FA for convenience on sensitive accounts"
    ],
    protection: [
      "Enable 2FA on email, banking, and social accounts first — they're the highest value",
      "Prefer authenticator apps or hardware keys over SMS where possible",
      "Store backup/recovery codes somewhere safe and offline",
      "Never share a 2FA code with anyone who contacts you asking for it"
    ],
    takeaway: "A stolen password isn't enough to break into an account protected by 2FA. It's one of the highest-impact, lowest-effort protections available."
  },
  {
    id: "safe-browsing",
    title: "Safe Browsing",
    icon: "globe",
    summary: "Recognizing risky websites and browser habits before they cost you.",
    explanation: "Not every website is what it claims to be. Malicious or compromised sites can trick users into downloading malware, entering credentials into fake forms, or granting unnecessary permissions. Safe browsing habits reduce exposure to these risks significantly.",
    example: "A user searches for 'free movie streaming' and clicks a top result. The site prompts a 'required browser update' — which is actually malware disguised as a legitimate update file.",
    warningSigns: [
      "Missing HTTPS (no padlock icon) on pages requesting sensitive info",
      "Excessive pop-ups, redirects, or fake 'system alert' banners",
      "Browser extensions requesting broad permissions unnecessarily",
      "Download prompts appearing without you having clicked download"
    ],
    protection: [
      "Check for HTTPS and a valid certificate before entering sensitive data",
      "Keep your browser updated and enable built-in phishing/malware protection",
      "Install browser extensions only from official stores, and only ones you need",
      "Use ad blockers or script blockers to reduce exposure to malicious ads"
    ],
    takeaway: "Treat unexpected prompts, downloads, or 'urgent' browser alerts as suspicious by default."
  },
  {
    id: "public-wifi",
    title: "Public Wi-Fi Security",
    icon: "wifi",
    summary: "Why open networks at cafes and airports need extra caution.",
    explanation: "Public Wi-Fi networks are often unencrypted or shared with strangers, making it easier for an attacker on the same network to intercept traffic or set up a fake 'lookalike' hotspot to capture data. This doesn't mean public Wi-Fi is unusable — it means sensitive activity needs extra protection.",
    example: "An attacker sets up a Wi-Fi hotspot named 'Airport_Free_WiFi' next to a real one at a terminal. Travelers who connect to the fake network have their unencrypted traffic visible to the attacker.",
    warningSigns: [
      "Multiple networks with very similar names in the same location",
      "A network with no password at all in a place you'd expect security",
      "Being prompted to install a 'certificate' or app to connect",
      "Websites suddenly loading without HTTPS while on public Wi-Fi"
    ],
    protection: [
      "Use a reputable VPN when connecting to public networks",
      "Avoid logging into banking or sensitive accounts on public Wi-Fi",
      "Confirm the exact network name with staff before connecting",
      "Turn off auto-connect to open Wi-Fi networks on your devices"
    ],
    takeaway: "Treat public Wi-Fi as untrusted by default — a VPN and avoiding sensitive logins go a long way."
  },
  {
    id: "data-privacy",
    title: "Data Privacy",
    icon: "eye-off",
    summary: "Controlling what information about you exists, and who can see it.",
    explanation: "Data privacy is about understanding what personal information you share, who collects it, and how it's used or protected. Oversharing — whether through app permissions, social media, or data broker sites — increases the information available to attackers for identity theft or targeted scams.",
    example: "A person's public social media profile lists their full birthdate, employer, and pet's name — all of which are common security question answers, giving an attacker enough to attempt an account recovery takeover.",
    warningSigns: [
      "Apps requesting permissions unrelated to their function (a flashlight app wanting contacts access)",
      "Oversharing personal milestones and identifiers publicly",
      "Not reviewing privacy settings after platform updates",
      "Using real answers to security questions that are publicly guessable"
    ],
    protection: [
      "Review app permissions and revoke ones that aren't necessary",
      "Set social media profiles to limit visibility of personal details",
      "Use fictitious (but memorable) answers for security questions",
      "Periodically search your own name to see what's publicly visible"
    ],
    takeaway: "Every piece of public information about you can potentially be used against you — share deliberately, not by default."
  },
  {
    id: "software-updates",
    title: "Software Updates",
    icon: "refresh-cw",
    summary: "Why 'remind me later' is one of the riskiest habits in computing.",
    explanation: "Software updates frequently patch security vulnerabilities that attackers actively exploit. Delaying updates leaves known, publicly documented weaknesses open on your device — some of which are exploited within days of being disclosed.",
    example: "The WannaCry ransomware outbreak in 2017 spread rapidly by exploiting a Windows vulnerability that had already been patched two months earlier — but many systems hadn't installed the update.",
    warningSigns: [
      "Repeatedly postponing operating system or app updates",
      "Running software versions that are officially 'end of life'",
      "Disabling automatic updates for convenience",
      "Ignoring update notifications from browsers or security software"
    ],
    protection: [
      "Enable automatic updates for operating systems and critical apps",
      "Restart devices when prompted so updates can finish installing",
      "Replace software or devices that no longer receive security updates",
      "Update firmware on routers and smart devices, not just computers and phones"
    ],
    takeaway: "An update is a patch for a known weakness — delaying it is choosing to stay exposed to a documented risk."
  },
  {
    id: "social-media",
    title: "Social Media Security",
    icon: "message-circle",
    summary: "Protecting accounts and information on the platforms you use daily.",
    explanation: "Social media accounts are valuable targets — they hold personal data, private messages, and the trust of your friends and followers, which attackers can exploit to run scams once an account is compromised. Strong account settings and cautious sharing habits protect both you and your network.",
    example: "An attacker gains access to a user's social account through a reused, breached password, then messages the victim's friends asking for 'emergency' money transfers, exploiting the existing trust in that relationship.",
    warningSigns: [
      "Login alerts from unfamiliar locations or devices",
      "Friends reporting strange messages sent 'from you'",
      "Third-party apps connected to your account that you don't recognize",
      "Quizzes or games requesting account access or personal details"
    ],
    protection: [
      "Enable 2FA on all social media accounts",
      "Regularly review and remove connected third-party apps",
      "Be cautious with quizzes/games that request extensive permissions",
      "Verify unusual requests from 'friends' through another channel before acting"
    ],
    takeaway: "A compromised social account can be weaponized against everyone who trusts it — protect it accordingly."
  }
];

// ---------------------------------------------------------------------
// 2. PHISHING SIMULATOR — fictional email scenarios only
// ---------------------------------------------------------------------
// verdict: "legitimate" | "suspicious" | "phishing"
const PHISHING_SCENARIOS = [
  {
    id: 1,
    from: "IT-Support@secure-mailhelpdesk.com",
    subject: "URGENT: Your mailbox will be disabled in 12 hours",
    preview: "We detected unusual sign-in activity. Verify your account immediately to avoid suspension.",
    body: "Dear User,\n\nWe detected unusual sign-in activity on your account. To avoid suspension of your mailbox within 12 hours, please verify your credentials using the secure link below.\n\n[Verify My Account Now]\n\nFailure to verify will result in permanent data loss.\n\nIT Support Team",
    verdict: "phishing",
    signs: [
      "Artificial urgency with a countdown ('12 hours') to prevent careful thinking",
      "Sender domain 'secure-mailhelpdesk.com' is not an official company domain",
      "Threat of permanent data loss to pressure quick action",
      "Generic greeting ('Dear User') instead of your actual name",
      "Vague 'verify your account' link instead of a specific, expected action"
    ],
    danger: "This message is designed to send you to a fake login page that captures your real password the moment you type it in, giving the attacker full access to your mailbox."
  },
  {
    id: 2,
    from: "notifications@github.com",
    subject: "[GitHub] New sign-in to your account from Chrome on macOS",
    preview: "We noticed a new sign-in to your account. If this was you, no action is needed.",
    body: "Hi there,\n\nWe noticed a new sign-in to your GitHub account.\n\nDevice: Chrome on macOS\nLocation: Austin, TX, USA\nTime: Today at 9:42 AM\n\nIf this was you, you can safely ignore this email. If you don't recognize this activity, please review your account security settings and change your password.\n\nThanks,\nThe GitHub Team",
    verdict: "legitimate",
    signs: [
      "Sender domain matches the real company exactly (github.com)",
      "No urgent threat or countdown — informational tone",
      "No link demanding immediate credential entry; suggests reviewing settings directly",
      "Specific, plausible details (device, location, time) consistent with a real login alert",
      "No request for passwords, codes, or payment"
    ],
    danger: "This is a standard security notification. It's still good practice to log in directly (not via any link) to check your account if you don't recognize the activity, but this message itself shows no attack indicators."
  },
  {
    id: 3,
    from: "billing@netfIix-support.com",
    subject: "Payment Declined – Update Your Billing Information",
    preview: "Your recent payment could not be processed. Update your billing info to keep your account active.",
    body: "Dear Customer,\n\nYour last payment was declined. To continue enjoying uninterrupted service, please update your billing information within 24 hours.\n\n[Update Billing Info]\n\nWe value your membership.\n\nBilling Department",
    verdict: "phishing",
    signs: [
      "Sender domain uses a capital 'I' instead of a lowercase 'l' — 'netfIix' mimics 'netflix' visually",
      "Generic greeting ('Dear Customer')",
      "24-hour urgency pressure to rush the decision",
      "Direct request to 'update billing information' via an embedded link rather than the official app or site",
      "No specific account details (name, last four digits) that a real billing notice would include"
    ],
    danger: "The link leads to a fake payment page designed to capture your credit card number, expiration date, and security code."
  },
  {
    id: 4,
    from: "sarah.chen@yourcompany.com",
    subject: "Can you send me the Q3 numbers when you get a sec?",
    preview: "Hey, need the Q3 report before the 2pm meeting if possible.",
    body: "Hey,\n\nSorry for the last-minute ask — could you send over the Q3 numbers spreadsheet before the 2pm meeting? Whatever you have is fine, doesn't need to be final.\n\nThanks!\nSarah",
    verdict: "suspicious",
    signs: [
      "Impersonating an internal coworker is a common tactic if the sender address doesn't quite match",
      "Requests for sensitive business data (financial figures) sent informally",
      "Time pressure ('before the 2pm meeting') discourages verification",
      "No obvious red flags in wording alone — the danger is entirely in whether the sender identity is genuine"
    ],
    danger: "If the domain is spoofed or slightly altered (worth checking character by character), this could be a business email compromise attempt aiming to extract confidential financial data. When in doubt, confirm with Sarah through a different channel, like a chat message or a call, before sending anything."
  },
  {
    id: 5,
    from: "prize@international-lotto-winners.net",
    subject: "CONGRATULATIONS!!! You Have Won $2,500,000 USD",
    preview: "Your email address has been selected as a winner in our international lottery draw.",
    body: "CONGRATULATIONS!!!\n\nYour email address has been randomly selected as the winner of $2,500,000 USD in our International Email Lottery Draw.\n\nTo claim your prize, reply with your full name, address, phone number, and a copy of your ID.\n\nRegards,\nClaims Department",
    verdict: "phishing",
    signs: [
      "You did not enter any lottery — winning something you never entered is a classic scam pattern",
      "Excessive punctuation and capitalization designed to create excitement and override caution",
      "Requests for personal identity documents up front, before any legitimate verification would occur",
      "Unofficial, unrelated domain name with no connection to any real lottery organization"
    ],
    danger: "Responding hands over enough personal information (name, address, ID copy) for identity theft, and often leads to requests for 'processing fees' to release the fake prize."
  },
  {
    id: 6,
    from: "no-reply@accounts.google.com",
    subject: "Security alert: A new device signed in to your Google Account",
    preview: "A Windows device just signed in to your account. Check activity to make sure it was you.",
    body: "Hi,\n\nA Windows device just signed in to your Google Account.\n\nYou're getting this email to make sure it was you.\n\nCheck activity — https://myaccount.google.com/notifications\n\nIf you don't recognize this activity, we recommend you secure your account.\n\nThe Google Accounts Team",
    verdict: "legitimate",
    signs: [
      "Sender domain matches Google's actual notification domain exactly",
      "The link shown points to Google's real account domain, not a lookalike",
      "Tone is informative rather than threatening, with no countdown or punishment",
      "Directs you to check activity yourself rather than demanding you 're-enter your password' through the email"
    ],
    danger: "This is a legitimate alert. Best practice is still to type google.com into your browser directly rather than clicking any email link, just as a habit — but this particular message shows no attack indicators."
  },
  {
    id: 7,
    from: "hr@yourcompany-portal.net",
    subject: "Action Required: Confirm Your Direct Deposit Details",
    preview: "Our payroll system has been updated. Please re-confirm your banking details to avoid a delay in your next paycheck.",
    body: "Dear Employee,\n\nOur payroll system has recently been upgraded. To avoid a delay in your next paycheck, please confirm your direct deposit details using the link below within 48 hours.\n\n[Confirm Banking Details]\n\nHuman Resources",
    verdict: "phishing",
    signs: [
      "The domain 'yourcompany-portal.net' is not your company's actual domain",
      "Generic 'Dear Employee' greeting rather than your name",
      "Direct request for banking details through an emailed link, which legitimate payroll changes rarely require this way",
      "48-hour urgency framed around losing pay, a strong emotional trigger"
    ],
    danger: "The linked form is designed to capture your bank account and routing numbers, which can be used to redirect your real paycheck or drain your account."
  },
  {
    id: 8,
    from: "orders@amazon.com",
    subject: "Your order has shipped",
    preview: "Your recent order #112-3456789-1234567 has shipped and is on its way.",
    body: "Hello,\n\nYour recent order has shipped!\n\nOrder #: 112-3456789-1234567\nEstimated delivery: Thursday, August 28\n\nTrack your package by visiting Your Orders on Amazon.com.\n\nThank you for shopping with us.",
    verdict: "legitimate",
    signs: [
      "Sender domain matches Amazon's real domain exactly",
      "Includes a specific, formatted order number rather than a vague reference",
      "No link requesting login credentials — directs you to check 'Your Orders' on the site itself",
      "Neutral, informational tone with no urgency or threats"
    ],
    danger: "No danger indicators present. As a habit, it's still safer to check order status by opening the Amazon app or typing the URL directly rather than clicking email links, especially if you weren't expecting a purchase."
  }
];

// ---------------------------------------------------------------------
// 3. CYBERSECURITY QUIZ — 15 multiple-choice questions
// ---------------------------------------------------------------------
const QUIZ_QUESTIONS = [
  {
    question: "What is the primary goal of a phishing attack?",
    options: [
      "To physically damage a computer",
      "To trick a person into revealing information or taking a harmful action",
      "To speed up a computer's performance",
      "To install a legitimate software update"
    ],
    correct: 1,
    explanation: "Phishing relies on deception to get a person to reveal credentials, click malicious links, or transfer money — it targets human trust, not hardware."
  },
  {
    question: "Which of these is the strongest password practice?",
    options: [
      "Using the same complex password everywhere so you can remember it",
      "Using a short password with symbols like 'P@ss1!'",
      "Using a unique, long passphrase per account, stored in a password manager",
      "Writing all your passwords in a notes app for easy access"
    ],
    correct: 2,
    explanation: "Uniqueness and length matter more than clever substitutions. A password manager makes unique long passphrases practical for every account."
  },
  {
    question: "What does two-factor authentication (2FA) add to your login process?",
    options: [
      "A second password identical to the first",
      "A second, independent verification step beyond your password",
      "An automatic password reset every week",
      "A faster login without needing a password"
    ],
    correct: 1,
    explanation: "2FA requires something in addition to your password — like a code from an app or a hardware key — so a stolen password alone isn't enough to log in."
  },
  {
    question: "Ransomware primarily works by:",
    options: [
      "Slowing down your internet connection",
      "Encrypting your files and demanding payment for their release",
      "Displaying targeted advertisements",
      "Automatically backing up your files to the cloud"
    ],
    correct: 1,
    explanation: "Ransomware encrypts files or locks systems, then demands a ransom — often in cryptocurrency — for restored access."
  },
  {
    question: "Which is the best defense against ransomware?",
    options: [
      "Paying the ransom immediately when demanded",
      "Disabling your antivirus so it doesn't interfere",
      "Maintaining regular, offline backups of important data",
      "Using the same password for backups and main accounts"
    ],
    correct: 2,
    explanation: "Offline (disconnected) backups mean an attacker's encryption of your live files doesn't destroy your only copy of the data."
  },
  {
    question: "You receive an email from your 'bank' urging immediate action with a countdown timer. What should you do first?",
    options: [
      "Click the link immediately to avoid losing your account",
      "Reply with your account number to confirm your identity",
      "Independently navigate to your bank's official site or app to check, without using the email's link",
      "Forward it to all your contacts as a warning"
    ],
    correct: 2,
    explanation: "Urgency is a manipulation tactic. Verifying independently — through a known, trusted channel — avoids falling for a spoofed link."
  },
  {
    question: "What is 'social engineering' in a cybersecurity context?",
    options: [
      "Designing user-friendly software interfaces",
      "Manipulating people into breaking normal security procedures",
      "Building social media platforms",
      "Engineering faster network hardware"
    ],
    correct: 1,
    explanation: "Social engineering exploits human psychology — trust, fear, urgency, authority — rather than technical vulnerabilities."
  },
  {
    question: "Why is public Wi-Fi considered risky for sensitive activity?",
    options: [
      "It's always slower than home internet",
      "Traffic can potentially be intercepted or a fake hotspot can be used to capture data",
      "It costs more money to use",
      "It automatically shares your files with everyone connected"
    ],
    correct: 1,
    explanation: "Open or shared networks make it easier for an attacker on the same network — or running a lookalike hotspot — to intercept unprotected traffic."
  },
  {
    question: "What does HTTPS (with a padlock icon) indicate about a website?",
    options: [
      "The site is guaranteed to be trustworthy and honest",
      "The connection between you and the site is encrypted in transit",
      "The site has been manually reviewed by your browser vendor",
      "The site cannot contain any malware"
    ],
    correct: 1,
    explanation: "HTTPS encrypts data in transit, protecting it from interception — but it doesn't guarantee the site's owner is trustworthy, since attackers can use HTTPS too."
  },
  {
    question: "Which of the following is the most important reason to install software updates promptly?",
    options: [
      "Updates always add new visual themes",
      "Updates often patch known security vulnerabilities attackers actively exploit",
      "Updates make your device run louder",
      "Updates are legally required in most countries"
    ],
    correct: 1,
    explanation: "Many updates exist specifically to close documented security holes — delaying them leaves a known weakness open."
  },
  {
    question: "A coworker calls claiming to be 'from IT' and asks for your password to 'fix an issue.' What should you do?",
    options: [
      "Give them the password since they claim to be IT",
      "Refuse to share your password and verify their identity through official channels",
      "Change your password to something simpler for them",
      "Ignore the call and tell no one"
    ],
    correct: 1,
    explanation: "Legitimate IT staff do not need your actual password. This is a classic social engineering / pretexting tactic — verify through a known, official channel."
  },
  {
    question: "What is the main privacy risk of oversharing personal details on social media?",
    options: [
      "It uses more phone storage",
      "It can give attackers information used for identity theft or security-question guessing",
      "It slows down your phone's battery life",
      "It has no real security risk"
    ],
    correct: 1,
    explanation: "Public details like birthdates, pet names, or hometowns are often the same answers used for account-recovery security questions."
  },
  {
    question: "Which sender detail is the most reliable indicator when evaluating a suspicious email?",
    options: [
      "The display name shown in your inbox",
      "The email signature's job title",
      "The actual sender domain/email address behind the display name",
      "Whether the email uses a friendly tone"
    ],
    correct: 2,
    explanation: "Display names can be freely set by anyone, but the underlying domain is harder to fake convincingly and is worth checking carefully."
  },
  {
    question: "What is malware?",
    options: [
      "A type of hardware firewall",
      "Any software intentionally designed to harm, disrupt, or spy on a system",
      "A backup tool built into most operating systems",
      "An outdated term no longer used in cybersecurity"
    ],
    correct: 1,
    explanation: "Malware is an umbrella term covering viruses, spyware, trojans, worms, and other software created to cause harm or enable unauthorized access."
  },
  {
    question: "Which practice best supports strong data privacy on your smartphone?",
    options: [
      "Granting every app all requested permissions to avoid pop-ups",
      "Regularly reviewing and limiting app permissions to only what's necessary",
      "Disabling your lock screen for faster access",
      "Sharing your exact location publicly at all times"
    ],
    correct: 1,
    explanation: "Reviewing permissions ensures apps only access the data they truly need, reducing the amount of personal information exposed if an app is compromised."
  }
];

// ---------------------------------------------------------------------
// 4. GLOSSARY — searchable security terms
// ---------------------------------------------------------------------
const GLOSSARY_TERMS = [
  { term: "Authentication", definition: "The process of verifying that someone is who they claim to be, typically through a password, biometric, or security token." },
  { term: "Authorization", definition: "The process of determining what an authenticated user or system is allowed to access or do." },
  { term: "CIA Triad", definition: "A core security model built on three principles: Confidentiality (data is only visible to those authorized), Integrity (data is accurate and unaltered), and Availability (data and systems are accessible when needed)." },
  { term: "DDoS", definition: "Distributed Denial of Service — an attack that floods a server or network with traffic from many sources to make it unavailable to legitimate users." },
  { term: "Encryption", definition: "The process of converting data into a coded format that can only be read by someone with the correct decryption key." },
  { term: "Exploit", definition: "A piece of code or technique that takes advantage of a specific vulnerability to cause unintended behavior or gain unauthorized access." },
  { term: "Firewall", definition: "A security system, hardware or software, that monitors and controls incoming and outgoing network traffic based on defined security rules." },
  { term: "Malware", definition: "Any software intentionally designed to cause damage, steal data, or gain unauthorized access to a system." },
  { term: "Multi-Factor Authentication (MFA)", definition: "A security method requiring two or more independent forms of verification to confirm identity, such as a password plus a one-time code." },
  { term: "Phishing", definition: "A social engineering attack that uses fraudulent messages, usually email, to trick people into revealing sensitive information or installing malware." },
  { term: "Ransomware", definition: "Malware that encrypts a victim's files or system and demands payment in exchange for restoring access." },
  { term: "Social Engineering", definition: "The use of psychological manipulation to trick people into breaking normal security procedures or revealing confidential information." },
  { term: "Two-Factor Authentication (2FA)", definition: "A specific type of MFA that uses exactly two verification factors, commonly a password and a one-time code." },
  { term: "VPN", definition: "Virtual Private Network — a service that encrypts your internet connection and routes it through a remote server, hiding your traffic from others on the same network." },
  { term: "Vulnerability", definition: "A weakness in a system, application, or process that could potentially be exploited by an attacker to cause harm." },
  { term: "Zero-Day", definition: "A vulnerability that is unknown to the software vendor and has no available patch, giving defenders 'zero days' to fix it before it can be exploited." }
];

// ---------------------------------------------------------------------
// 5. SECURITY CHECKLIST — actionable recommendations
// ---------------------------------------------------------------------
const CHECKLIST_ITEMS = [
  { id: "chk-2fa", label: "Enable two-factor authentication on your email, banking, and social accounts" },
  { id: "chk-passwords", label: "Use unique, long passwords stored in a password manager" },
  { id: "chk-updates", label: "Install pending software and operating system updates" },
  { id: "chk-backups", label: "Back up important files, with at least one copy stored offline" },
  { id: "chk-links", label: "Avoid clicking links or attachments from unexpected or unverified senders" },
  { id: "chk-wifi", label: "Secure your home Wi-Fi with a strong password and updated router firmware" },
  { id: "chk-privacy", label: "Review privacy settings on your social media and app accounts" },
  { id: "chk-vpn", label: "Use a VPN when connecting to public Wi-Fi networks" },
  { id: "chk-permissions", label: "Review and limit app permissions on your phone" },
  { id: "chk-antivirus", label: "Keep antivirus/anti-malware protection active and up to date" }
];
