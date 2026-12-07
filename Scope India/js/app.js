(function () {
    "use strict";

    const COURSES = [
        {
            id: 1,
            pic: "img/java.jpg",
            course: "Java Full Stack",
            duration_course: "4 months",
            duration_training: "3 months",
            fee: 40000,
            types: "Software Programing Course",
            content: ["JAVA", "J2EE", "Spring", "MySQL", "HTML 6", "CSS 4", "Bootstrap 5/SASS", "Javascript ES 7", "JQuery", "React JS", "Regular Expression", "REST Services", "SEO Basics", "GIT Version Control", "Web Hosting Techniques", "Logical Reasoning", "Live Projects with Suffix E Solution", "Interview Preparation", "OJT", "Placement Support"]
        },
        {
            id: 2,
            pic: "img/python.jpg",
            course: "Python Full Stack",
            duration_course: "4 months",
            duration_training: "3 months",
            fee: 40000,
            types: "Software Programing Course",
            content: ["Python 3.12", "Django", "SqLite", "MySQL", "HTML 6", "CSS 4", "Bootstrap 5/SASS", "Javascript ES 7", "JQuery", "React JS", "Regular Expression", "REST Services", "SEO Basics", "GIT Version Control", "Web Hosting Techniques", "Logical Reasoning", "Live Projects with Suffix E Solution", "Interview Preparation", "OJT", "Placement Support"]
        },
        {
            id: 3,
            pic: "img/php.png",
            course: "PHP Full Stack",
            duration_course: "4 months",
            duration_training: "3 months",
            fee: 40000,
            types: "Software Programing Course",
            content: ["PHP 8", "Codeigniter 4/Laravel 8", "WordPress", "MySQL", "HTML 6", "CSS 4", "Bootstrap 5/SASS", "Javascript ES 7", "JQuery", "React JS", "Regular Expression", "REST Services", "SEO Basics", "GIT Version Control", "Web Hosting Techniques", "Logical Reasoning", "Live Projects with Suffix E Solution", "Interview Preparation", "OJT", "Placement Support"]
        },
        {
            id: 4,
            pic: "img/DotNet.jpg",
            course: ".Net Core Full Stack",
            duration_course: "4 months",
            duration_training: "3 months",
            fee: 40000,
            types: "Software Programing Course",
            content: ["C#.Net", ".Net 6 Core MVC", "Razor Coding", "MsSQL", "HTML 6", "CSS 4", "Bootstrap 5/SASS", "Javascript ES 7", "JQuery", "React JS", "Regular Expression", "REST Services", "SEO Basics", "GIT Version Control", "Web Hosting Techniques", "Logical Reasoning", "Live Projects with Suffix E Solution", "Interview Preparation", "OJT", "Placement Support"]
        },
        {
            id: 5,
            pic: "img/mern.jpg",
            course: "MERN Full Stack",
            duration_course: "4 months",
            duration_training: "3 months",
            fee: 40000,
            types: "Software Programing Course",
            content: ["MongoDB", "Express JS", "Node JS", "MySQL", "HTML 6", "CSS 4", "Bootstrap 5/SASS", "Javascript ES 7", "JQuery", "React JS", "Regular Expression", "REST Services", "SEO Basics", "GIT Version Control", "Web Hosting Techniques", "Logical Reasoning", "Live Projects with Suffix E Solution", "Interview Preparation", "OJT", "Placement Support"]
        },
        {
            id: 6,
            pic: "img/mean.jpg",
            course: "MEAN Full Stack",
            duration_course: "4 months",
            duration_training: "3 months",
            fee: 40000,
            types: "Software Programing Course",
            content: ["MongoDB", "Express JS", "Angular", "Node JS", "MySQL", "HTML 6", "CSS 4", "Bootstrap 5/SASS", "Javascript ES 7", "JQuery", "React JS", "Regular Expression", "REST Services", "SEO Basics", "GIT Version Control", "Web Hosting Techniques", "Logical Reasoning", "Live Projects with Suffix E Solution", "Interview Preparation", "OJT", "Placement Support"]
        },
        {
            id: 7,
            pic: "img/flutter.jpg",
            course: "Flutter Android IOS Mobile App",
            duration_course: "3 months",
            duration_training: "3 months",
            fee: 40000,
            types: "Software Programing Course",
            content: ["SQL", "Dart", "Flutter", "Firebase", "SQLite", "App Deployment Tools", "State Management - Provider", "Regular Expression", "REST APIs", "GIT Version Control", "Live Projects with Suffix E Solution", "Interview Preparation", "OJT", "Placement Support"]
        },
        {
            id: 8,
            pic: "img/PLs.jpg",
            course: "IONIC Android IOS Mobile App",
            duration_course: "3 months",
            duration_training: "3 months",
            fee: 40000,
            types: "Software Programing Course",
            content: ["Ionic 5 framework", "Cordova/Capacitor", "Native API", "Angular", "HTML 6", "CSS 4", "Javascript ES 7", "App Deployment Tools", "JQuery", "Typescript", "REST Services", "GIT Version Control", "Live Projects with Suffix E Solution", "Interview Preparation", "Placement Support"]
        },
        {
            id: 9,
            pic: "img/software-engineer.jpeg.webp",
            course: "Website Designing Course",
            duration_course: "4 months",
            duration_training: "3 months",
            fee: 40000,
            types: "Software Programing Course",
            content: ["PHP 8", "Codeigniter 4/Laravel 8", "WordPress", "MySQL", "HTML 6", "CSS 4", "Bootstrap 5/SASS", "Javascript ES 7", "JQuery", "React JS", "Regular Expression", "REST Services", "SEO Basics", "GIT Version Control", "Web Hosting Techniques", "Logical Reasoning", "Live Projects with Suffix E Solution", "Interview Preparation", "OJT", "Placement Support"]
        },
        {
            id: 10,
            pic: "img/register.webp",
            course: "UI/UX Designing Training",
            duration_course: "3 months",
            duration_training: "1 months",
            fee: 40000,
            types: "Software Programing Course",
            content: ["Graphic Designing Concepts", "UI & UX Concepts & Designing", "Adobe Photoshop", "Adobe Illustrator", "HTML", "CSS", "Javascript", "JQuery", "Bootstrap", "Figma", "Logo-Web-Mobile App Designing", "Live Projects with Suffix E Solution", "Interview Preparation", "OJT", "Placement Support"]
        },
        {
            id: 11,
            pic: "img/software-engineer.jpeg.webp",
            course: "Software Testing Advanced",
            duration_course: "4 months",
            duration_training: "3 months",
            fee: 40000,
            types: "Software Testing Course",
            content: ["Software testing fundamentals based on ISTQB", "ISTQB Exam Preparation", "SQL", "Java/Python", "SEO Basics", "Selenium (IDE+WEBDRIVER)", "Selenium-testNG/pytest", "Cucumber/Behave", "Maven integration with selenium and POM", "Version Control Tool GITHUB", "Appium Testing", "Postman REST API", "JMeter", "Loadrunner", "Live Projects with Suffix E Solutions", "Interview Preparation", "Placement Support"]
        },
        {
            id: 12,
            pic: "img/cloud.jpg",
            course: "Networking, Server, & Cloud Administration",
            duration_course: "8 months",
            duration_training: "3 months",
            fee: 40000,
            types: "Networking, Server, & Cloud",
            content: ["CCNA (200-301)", "AWS Architect – Associate", "MS Azure Administrator", "MCSE-Server Infrastructure", "RHCE", "Computer Hardware", "Live Projects with Suffix E Solutions", "Interview Preparation", "Placement Support"]
        },
        {
            id: 13,
            pic: "img/cloud.jpg",
            course: "AWS Architect Associate",
            duration_course: "40 hours",
            duration_training: "1 months",
            fee: 20000,
            types: "Networking, Server, & Cloud",
            content: ["Introduction of Cloud Computing", "Introduction of AWS, Elastic Compute Cloud (Ec2)", "Managing Ec2 Instances", "Management of Elastic Block Storage", "Configuring Elastic Load Balancing, Auto Scaling, Network & Security", "Managing Amazon Virtual Private Cloud (VPC)", "Amazon Route 53", "Setup of Storage and Content Delivery Services", "Managing Security and Identity Management Services", "Managing Database Services", "Management Tools-Cloud Watch, Cloud Formation", "Managing Application Services-SES, SQS, SNS", "Live Deployment", "Interview Preparation", "Placement Support"]
        },
        {
            id: 14,
            pic: "img/cloud.jpg",
            course: "Ms Azure Cloud Administrator",
            duration_course: "40 hours",
            duration_training: "1 months",
            fee: 20000,
            types: "Networking, Server, & Cloud",
            content: ["Cloud Computing Basics", "Cloud Computing Development Models", "VM Deployment (Linux and Windows)", "Deploying Webserver Engines – Apache and IIS", "Availability Sets, Availability Zones", "Azure Virtual Machines - Data Disks", "Creating a Storage Account, Azure Storage Explorer", "Azure File Shares, Azure File Sync and RSV Deletion", "Azure Backup Service - Snapshot and RSV", "Azure VM Backup, Restore VM, MARS Agent Configuration", "Azure App Services and Deploying a .NET Based Application", "Configure and Managing Virtual Networks in Azure Platform", "Azure Load Balancer Service and Azure Application Gateway", "Jump Server and Bastion Host Configuration", "Azure Firewall, and Azure DNS", "Azure Entra ID, Azure Entra ID Users and Group Management", "Manage Azure Subscriptions, Azure AD Roles", "Azure AD Custom Domains", "RBAC and Custom Roles in Azure", "Migration (On-Premises Active Directory to Azure Entra ID)", "Container Concepts and Containerization Using Docker", "Live Projects with Suffix E Solutions", "Interview Preparation", "Placement Support"]
        }
    ];

    const DEFAULT_USER = {
        first_name: "Student",
        last_name: "Demo",
        gender: "Male",
        DOB: "2001-05-14",
        E_mail: "student@scopeindia.org",
        phone_number: "9876543210",
        country: "India",
        state: "Kerala",
        city: "Thiruvananthapuram",
        hobbies: ["Reading", "Sports"],
        password: "demo",
        courses: ["Python Full Stack", "AWS Architect Associate"]
    };

    const STORAGE_KEY = "scope_india_demo_user";
    const RESET_EMAIL_KEY = "scope_india_reset_email";

    function getUser() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_USER));
                return { ...DEFAULT_USER };
            }
            return JSON.parse(raw);
        } catch (e) {
            return { ...DEFAULT_USER };
        }
    }

    function saveUser(user) {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
        } catch (e) {
            // Ignore storage restrictions
        }
    }

    function ensureCourseModal() {
        if (document.getElementById("courseDetailModal")) return;
        const modalHtml = `
            <div class="modal fade" id="courseDetailModal" tabindex="-1" aria-labelledby="courseDetailTitle" aria-hidden="true">
                <div class="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
                    <div class="modal-content rounded-3 border-0 shadow">
                        <div class="modal-header bg-primary text-white">
                            <h5 class="modal-title text-white" id="courseDetailTitle">Course Details</h5>
                            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div class="modal-body p-4">
                            <div class="d-flex flex-wrap align-items-center gap-3 mb-3">
                                <img id="courseModalImg" src="" alt="" style="width:72px;height:72px;border-radius:50%;object-fit:cover;">
                                <div>
                                    <span id="courseModalType" class="badge bg-secondary mb-1"></span>
                                    <div id="courseModalDuration" class="text-muted small"></div>
                                    <div id="courseModalFee" class="fw-bold text-primary mt-1"></div>
                                </div>
                            </div>
                            <h6 class="fw-bold mb-2">Syllabus & Highlights</h6>
                            <div id="courseModalContent" class="d-flex flex-wrap gap-2"></div>
                        </div>
                        <div class="modal-footer">
                            <a href="join.html" class="btn btn-primary rounded-pill px-4">Join Now</a>
                            <button type="button" class="btn btn-outline-secondary rounded-pill px-4" data-bs-dismiss="modal">Close</button>
                        </div>
                    </div>
                </div>
            </div>`;
        document.body.insertAdjacentHTML("beforeend", modalHtml);
    }

    function openCourseModal(courseNameOrId) {
        ensureCourseModal();
        const found = COURSES.find(c =>
            c.id === courseNameOrId ||
            c.course.toLowerCase() === String(courseNameOrId).toLowerCase() ||
            c.course.toLowerCase().includes(String(courseNameOrId).toLowerCase())
        );
        if (!found) return;

        document.getElementById("courseDetailTitle").textContent = found.course;
        document.getElementById("courseModalImg").src = found.pic;
        document.getElementById("courseModalImg").alt = found.course;
        document.getElementById("courseModalType").textContent = found.types;
        document.getElementById("courseModalDuration").textContent =
            `${found.duration_course} course + ${found.duration_training} On-the-Job Training`;
        document.getElementById("courseModalFee").textContent =
            `Course Fee: ₹${found.fee.toLocaleString("en-IN")}`;

        const contentEl = document.getElementById("courseModalContent");
        contentEl.innerHTML = found.content
            .map(item => `<span class="badge bg-light text-dark border px-3 py-2">${item}</span>`)
            .join("");

        const modalEl = document.getElementById("courseDetailModal");
        const modal = new bootstrap.Modal(modalEl);
        modal.show();
    }

    function showAlert(containerId, message, type) {
        const el = document.getElementById(containerId);
        if (!el) return;
        el.innerHTML = `<div class="alert alert-${type} alert-dismissible fade show mt-3" role="alert">
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        </div>`;
    }

    // Footer email quick-signup across pages
    document.addEventListener("DOMContentLoaded", function () {
        document.querySelectorAll(".footer .position-relative").forEach(function (box) {
            const input = box.querySelector("input");
            const btnLink = box.querySelector("a[href*='join.html']");
            if (input && btnLink) {
                btnLink.addEventListener("click", function (e) {
                    const emailVal = input.value.trim();
                    if (emailVal) {
                        e.preventDefault();
                        window.location.href = `join.html?email=${encodeURIComponent(emailVal)}`;
                    }
                });
            }
        });

        // Home page "Read More" course modal wiring
        document.querySelectorAll("[data-course-modal]").forEach(function (el) {
            el.addEventListener("click", function (e) {
                e.preventDefault();
                openCourseModal(el.getAttribute("data-course-modal"));
            });
        });
    });

    window.ScopeApp = {
        COURSES,
        getUser,
        saveUser,
        openCourseModal,
        showAlert,
        RESET_EMAIL_KEY
    };
})();
