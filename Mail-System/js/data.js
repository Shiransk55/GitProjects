(function () {
    const initialEmails = [
        {
            id: "msg-101",
            from: "GitHub",
            fromFull: "GitHub <noreply@github.com>",
            subject: "[GitHub] Your repository Mail-System is ready for Pages",
            body: "Hi there, you can publish your static site directly from your main branch using GitHub Pages.",
            rawbody: "<p>Hi there,</p><p>Your static <strong>Mail-System</strong> UI/UX project is ready to host on <strong>GitHub Pages</strong>.</p><p>Go to <em>Settings &rarr; Pages</em> in your repository and select your branch to go live.</p><p>Best,<br>GitHub Team</p>",
            date: "10:42 AM",
            dates: "Mon 7 Dec 2026, 10:42:00",
            unread: true,
            starred: true,
            labels: ["INBOX", "IMPORTANT", "STARRED"]
        },
        {
            id: "msg-102",
            from: "Google Workspace",
            fromFull: "Google Workspace Team <workspace-noreply@google.com>",
            subject: "Welcome to your refreshed Inbox experience",
            body: "Explore smart categorization across Primary, Promotions, Social, and Updates tabs.",
            rawbody: "<p>Hello,</p><p>Welcome to your clean webmail interface. Click any email row to read, star important threads, compose rich-text messages, or filter with the search bar.</p><p>Regards,<br>Google Workspace Team</p>",
            date: "9:15 AM",
            dates: "Mon 7 Dec 2026, 09:15:00",
            unread: true,
            starred: false,
            labels: ["INBOX"]
        },
        {
            id: "msg-103",
            from: "Alex Rivera",
            fromFull: "Alex Rivera <alex.rivera@example.com>",
            subject: "Design review notes & UI polish checklist",
            body: "Attached the final spacing adjustments for the sidebar, toolbar, and compose window.",
            rawbody: "<p>Hey,</p><p>I went through the mail layout and noted a few highlights:</p><ul><li>Collapsible left navigation rail</li><li>Rich-text compose toolbar with font, size, color, and emoji support</li><li>Responsive mail reader pane</li></ul><p>Let me know what you think!</p><p>&mdash; Alex</p>",
            date: "Yesterday",
            dates: "Sun 6 Dec 2026, 16:20:00",
            unread: false,
            starred: true,
            labels: ["INBOX", "IMPORTANT", "STARRED"]
        },
        {
            id: "msg-104",
            from: "Figma Community",
            fromFull: "Figma <announcements@figma.com>",
            subject: "Weekly UI Inspiration: Clean Webmail Layouts",
            body: "Discover top community templates, icon packs, and interactive prototypes this week.",
            rawbody: "<p><strong>Weekly UI Inspiration</strong></p><p>Check out curated clean dashboard and webmail concepts shared by designers this week.</p>",
            date: "5 Dec",
            dates: "Sat 5 Dec 2026, 11:05:00",
            unread: true,
            starred: false,
            labels: ["INBOX", "CATEGORY_PROMOTIONS"]
        },
        {
            id: "msg-105",
            from: "Cloudflare",
            fromFull: "Cloudflare Deals <offers@cloudflare-promo.example.com>",
            subject: "Save 30% on static site analytics & custom domains",
            body: "Limited-time offer for developers hosting personal portfolios and open-source docs.",
            rawbody: "<p>Upgrade your static project with global edge caching and zero-config SSL.</p>",
            date: "3 Dec",
            dates: "Thu 3 Dec 2026, 14:30:00",
            unread: false,
            starred: false,
            labels: ["INBOX", "CATEGORY_PROMOTIONS"]
        },
        {
            id: "msg-106",
            from: "LinkedIn",
            fromFull: "LinkedIn <messages-noreply@linkedin.com>",
            subject: "3 new profile views and connection requests",
            body: "Priya Nair and 2 others viewed your portfolio project on GitHub.",
            rawbody: "<p>People are checking out your recent work. Connect with peers and recruiters in your network.</p>",
            date: "4 Dec",
            dates: "Fri 4 Dec 2026, 18:12:00",
            unread: true,
            starred: false,
            labels: ["INBOX", "CATEGORY_SOCIAL"]
        },
        {
            id: "msg-107",
            from: "Dev Community",
            fromFull: "DEV <yo@dev.to>",
            subject: "New comment on your Frontend UI post",
            body: "Sam left a comment: 'Really clean pure HTML/CSS/JS implementation!'",
            rawbody: "<p><strong>Sam</strong> commented on your post:</p><blockquote>Really clean pure HTML/CSS/JS implementation!</blockquote>",
            date: "2 Dec",
            dates: "Wed 2 Dec 2026, 08:45:00",
            unread: false,
            starred: false,
            labels: ["INBOX", "CATEGORY_SOCIAL"]
        },
        {
            id: "msg-108",
            from: "Vercel",
            fromFull: "Vercel <notifications@vercel.com>",
            subject: "Deployment status: Static assets verified",
            body: "All HTML, CSS, JS, and image assets built with zero warnings.",
            rawbody: "<p>Your static bundle passed all checks and is ready to preview.</p>",
            date: "6 Dec",
            dates: "Sun 6 Dec 2026, 12:10:00",
            unread: true,
            starred: false,
            labels: ["INBOX", "CATEGORY_UPDATES"]
        },
        {
            id: "msg-109",
            from: "Stack Overflow",
            fromFull: "Stack Overflow <do-not-reply@stackoverflow.email>",
            subject: "Weekly digest: Bootstrap 5 & vanilla DOM tips",
            body: "Top answered questions in JavaScript, CSS Grid, and responsive layouts.",
            rawbody: "<p>Here are this week's highest-voted answers on frontend layout and DOM manipulation.</p>",
            date: "1 Dec",
            dates: "Tue 1 Dec 2026, 07:30:00",
            unread: false,
            starred: false,
            labels: ["INBOX", "CATEGORY_FORUMS"]
        },
        {
            id: "msg-110",
            from: "Me",
            fromFull: "Me <you@example.com>",
            subject: "Project handoff & static UI package",
            body: "Shared the standalone Mail-System UI folder ready for GitHub hosting.",
            rawbody: "<p>Hi team,</p><p>I have packaged the pure UI/UX version of Mail-System into a standalone static folder.</p>",
            date: "5 Dec",
            dates: "Sat 5 Dec 2026, 19:00:00",
            unread: false,
            starred: false,
            labels: ["SENT"]
        },
        {
            id: "msg-111",
            from: "Draft",
            fromFull: "Me <you@example.com>",
            subject: "Roadmap ideas for v2 (Draft)",
            body: "Add dark mode toggle, keyboard shortcuts, and local storage persistence...",
            rawbody: "<p>Notes for future enhancements:</p><ul><li>Dark theme toggle</li><li>Keyboard navigation</li></ul>",
            date: "4 Dec",
            dates: "Fri 4 Dec 2026, 15:40:00",
            unread: false,
            starred: false,
            labels: ["DRAFT"]
        },
        {
            id: "msg-112",
            from: "Calendar Reminder",
            fromFull: "Google Calendar <calendar-notification@google.com>",
            subject: "Snoozed: Sprint Demo Tomorrow at 11:00 AM",
            body: "Reminder snoozed until Monday morning.",
            rawbody: "<p>Event: <strong>Sprint Demo</strong><br>Time: Tomorrow at 11:00 AM</p>",
            date: "3 Dec",
            dates: "Thu 3 Dec 2026, 09:00:00",
            unread: false,
            starred: false,
            labels: ["SNOOZED"]
        },
        {
            id: "msg-113",
            from: "Prize Notice",
            fromFull: "Rewards <promo@unknown-spam.example>",
            subject: "Claim your instant reward now!",
            body: "Click immediately to verify your prize eligibility.",
            rawbody: "<p>This is a sample spam message for UI demonstration.</p>",
            date: "29 Nov",
            dates: "Sun 29 Nov 2026, 03:15:00",
            unread: false,
            starred: false,
            labels: ["SPAM"]
        },
        {
            id: "msg-114",
            from: "Old Newsletter",
            fromFull: "News Digest <digest@example.com>",
            subject: "Archived October Summary",
            body: "Monthly roundup moved to trash.",
            rawbody: "<p>Sample trashed email for UI demonstration.</p>",
            date: "25 Nov",
            dates: "Wed 25 Nov 2026, 10:00:00",
            unread: false,
            starred: false,
            labels: ["TRASH"]
        }
    ];

    window.MAIL_DATA = initialEmails.map(item => ({ ...item, labels: [...item.labels] }));
    window.ACTIVE_FOLDER = "primary1";
    window.CURRENT_OPEN_EMAIL_ID = null;

    const FOLDER_CONFIG = {
        primary1: { empty: "No Mails", match: m => m.labels.includes("INBOX") && !m.labels.includes("SPAM") && !m.labels.includes("TRASH") && !m.labels.includes("CATEGORY_PROMOTIONS") && !m.labels.includes("CATEGORY_SOCIAL") && !m.labels.includes("CATEGORY_UPDATES") },
        promotions1: { empty: "No Promotions", match: m => m.labels.includes("CATEGORY_PROMOTIONS") && !m.labels.includes("TRASH") && !m.labels.includes("SPAM") },
        social1: { empty: "No Social", match: m => m.labels.includes("CATEGORY_SOCIAL") && !m.labels.includes("TRASH") && !m.labels.includes("SPAM") },
        updates1: { empty: "No Updates", match: m => m.labels.includes("CATEGORY_UPDATES") && !m.labels.includes("TRASH") && !m.labels.includes("SPAM") },
        starred1: { empty: "No Starred mails", match: m => m.starred && !m.labels.includes("TRASH") },
        snoozed1: { empty: "No Snoozed mails", match: m => m.labels.includes("SNOOZED") },
        sent1: { empty: "No Sent mails", match: m => m.labels.includes("SENT") && !m.labels.includes("TRASH") },
        drafts1: { empty: "No drafts", match: m => m.labels.includes("DRAFT") && !m.labels.includes("TRASH") },
        important1: { empty: "No important mails", match: m => m.labels.includes("IMPORTANT") && !m.labels.includes("TRASH") },
        chats1: { empty: "No Chats", match: m => m.labels.includes("CHAT") },
        scheduled1: { empty: "No Scheduled mails", match: m => m.labels.includes("SCHEDULED") },
        allMail1: { empty: "No mails", match: m => !m.labels.includes("SPAM") && !m.labels.includes("TRASH") },
        spam1: { empty: "No spam", match: m => m.labels.includes("SPAM") },
        trash1: { empty: "No Trash", match: m => m.labels.includes("TRASH") },
        forums1: { empty: "No forums", match: m => m.labels.includes("CATEGORY_FORUMS") && !m.labels.includes("TRASH") }
    };

    function escapeHtml(str) {
        return String(str || "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");
    }

    function buildEmailRow(email) {
        const starClass = email.starred ? "bi bi-star-fill" : "fa-regular fa-star";
        const starStyle = email.starred ? "font-size:x-small;color:black;" : "font-size:x-small;color:rgb(187, 187, 187);";
        const starSelect = email.starred ? "starSelect" : "unstarSelect";
        const readSelect = email.unread ? "unreadSelect" : "readSelect";
        const weight = email.unread ? "500" : "400";
        const readBtnTitle = email.unread ? "mark as read" : "mark as unread";
        const readBtnIcon = email.unread ? "fa-solid fa-envelope-open g markRead" : "fa-solid fa-envelope g markUnread";

        return `
        <div class="row py-2 ps-3 mainMailBody ${starSelect} ${readSelect}" style="position:relative;height:30px;margin-top:1.25px;background-color:white;overflow:hidden;margin-left:0px;margin-right:0px;">
            <div class="col" style="max-width:30px;">
                <input class="mt-2 checkmail" type="checkbox" style="width:13px;height:13px;border-radius:4px;background-color:white;cursor:pointer;position:absolute;top:5px;left:15px"/>
                <i class="${starClass} ms-3 me-2 star" style="${starStyle}"></i>
                <span style="display:none;" class="emailId">${escapeHtml(email.id)}</span>
            </div>
            <div class="col EmailBody" onclick="mailBody(this)">
                <span style="display:none;" class="readId">${escapeHtml(email.id)}</span>
                <div class="row">
                    <div class="htmlBody" style="display:none;">
                        <div class="mailHeader1">
                            <div class="col">
                                <div class="row" style="font-size:20px;font-weight:500;">${escapeHtml(email.subject)}</div>
                                <div class="row mt-2 text-muted">
                                    <div class="col-9">${escapeHtml(email.fromFull)}</div>
                                    <div class="col-3 text-end">${escapeHtml(email.dates)}</div>
                                </div>
                            </div>
                        </div>
                        <div class="mailBody1">${email.rawbody}</div>
                    </div>
                    <div class="col-2" style="overflow:hidden;white-space:nowrap;text-overflow:ellipsis;">
                        <span class="emailread" style="font-weight:${weight};font-size:12px;">${escapeHtml(email.from)}</span>
                    </div>
                    <div class="col-9" style="overflow:hidden;white-space:nowrap;text-overflow:ellipsis;">
                        <span class="emailread" style="font-weight:${weight};font-size:12px;">${escapeHtml(email.subject)}</span><span style="font-size:12px;color:#5f6368;"> - ${escapeHtml(email.body)}</span>
                    </div>
                    <div class="col-1 mailDate" style="overflow:hidden;white-space:nowrap;">
                        <span class="emailread" style="font-weight:${weight};font-size:12px;">${escapeHtml(email.date)}</span>
                    </div>
                    <div class="col-1 mailEdit" style="display:none;">
                        <span style="display:none;" class="readId">${escapeHtml(email.id)}</span>
                        <button type="button" style="outline:none;border:none;background-color:white;">
                            <i title="Delete" class="bi bi-trash g markDelete" style="color:rgb(143, 143, 143);font-size:12px;border-radius:45%;"></i>
                        </button>
                        <button type="button" style="outline:none;border:none;background-color:white;">
                            <i title="${readBtnTitle}" class="${readBtnIcon}" style="color:rgb(143, 143, 143);font-size:12px;border-radius:45%;"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>`;
    }

    window.renderAllFolders = function (customFilterFn) {
        Object.keys(FOLDER_CONFIG).forEach(folderId => {
            const container = document.getElementById(folderId);
            if (!container) return;
            const cfg = FOLDER_CONFIG[folderId];
            let list = window.MAIL_DATA.filter(cfg.match);
            if (typeof customFilterFn === "function") {
                list = list.filter(customFilterFn);
            }
            if (list.length === 0) {
                container.innerHTML = `<div style="background-color: white;height:100%;min-height:360px;text-align:center;padding-top:10%;color:#5f6368;">${cfg.empty}</div>`;
            } else {
                container.innerHTML = list.map(buildEmailRow).join("");
            }
        });

        // Reset bulk toolbar selection state
        $("#checkAll").prop("checked", false);
        $("#MailBodyHead").hide();
        $("#threeDot").show();
    };

    window.showToast = function (message) {
        const banner = document.getElementById("toast_banner");
        if (!banner) return;
        banner.textContent = message;
        banner.style.display = "block";
        clearTimeout(window._toastTimer);
        window._toastTimer = setTimeout(() => {
            banner.style.display = "none";
        }, 2600);
    };

    document.addEventListener("DOMContentLoaded", function () {
        window.renderAllFolders();
    });
})();
