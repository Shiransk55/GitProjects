let No = 0;
let DNo = 0;
let font = 'Arial, Helvetica, sans-serif';
let sizes = '12px';
let color = 'black';
let backColor = 'white';
let classUnderline = "";
let classStike = "";
let bold = 'normal';
let italic = 'normal';
let lastFocusedSpan = document.getElementById('No0');
let historyStack = [];
let redoStack = [];
let editableDiv = document.getElementById('DNo0');

function SpanAdd() {
    if (!lastFocusedSpan) {
        lastFocusedSpan = document.querySelector('#EditableDiv span');
    }
    if (!lastFocusedSpan) return;

    let classname = classStike + classUnderline;
    const prevParent = lastFocusedSpan.parentNode;
    const nextSib = lastFocusedSpan.nextSibling;

    const Span = document.createElement('span');
    No += 1;
    Span.id = 'No' + String(No);
    Span.style.fontFamily = font;
    Span.style.fontSize = sizes;
    Span.style.color = color;
    Span.style.backgroundColor = backColor;
    Span.contentEditable = "true";
    Span.style.fontWeight = bold;
    Span.style.fontStyle = italic;
    Span.className = classname.trim();
    Span.tabIndex = No;

    if (lastFocusedSpan.textContent.trim() === "" && prevParent.children.length > 1) {
        prevParent.insertBefore(Span, lastFocusedSpan);
        lastFocusedSpan.remove();
    } else {
        prevParent.insertBefore(Span, nextSib);
    }

    const range = document.createRange();
    const sel = window.getSelection();
    range.setStart(Span, 0);
    range.collapse(true);
    sel.removeAllRanges();
    sel.addRange(range);
    Span.focus();
    lastFocusedSpan = Span;
    saveState();
}

document.addEventListener('click', () => {
    if (lastFocusedSpan && lastFocusedSpan.parentElement) {
        editableDiv = lastFocusedSpan.parentElement;
    }
});

document.getElementById('EditableDiv').addEventListener('keydown', function (event) {
    if (event.key === 'Enter') {
        event.preventDefault();
        DNo += 1;
        const div = document.createElement('div');
        div.id = 'DNo' + String(DNo);
        editableDiv.parentNode.insertBefore(div, editableDiv.nextSibling);
        editableDiv = div;

        let classname = classStike + classUnderline;
        const Span = document.createElement('span');
        No += 1;
        Span.id = 'No' + String(No);
        Span.style.fontFamily = font;
        Span.style.fontSize = sizes;
        Span.style.color = color;
        Span.style.backgroundColor = backColor;
        Span.contentEditable = "true";
        Span.style.fontWeight = bold;
        Span.style.fontStyle = italic;
        Span.className = classname.trim();
        Span.tabIndex = No;
        editableDiv.appendChild(Span);

        const range = document.createRange();
        const sel = window.getSelection();
        range.setStart(Span, 0);
        range.collapse(true);
        sel.removeAllRanges();
        sel.addRange(range);
        Span.focus();
        lastFocusedSpan = Span;
        saveState();
    }
});

function saveState() {
    const root = document.getElementById('EditableDiv');
    if (root) historyStack.push(root.innerHTML);
}

function undo() {
    const root = document.getElementById('EditableDiv');
    if (historyStack.length > 0 && root) {
        redoStack.push(root.innerHTML);
        root.innerHTML = historyStack.pop();
    }
}

function redo() {
    const root = document.getElementById('EditableDiv');
    if (redoStack.length > 0 && root) {
        historyStack.push(root.innerHTML);
        root.innerHTML = redoStack.pop();
    }
}

document.getElementById('bold').addEventListener('click', () => {
    bold = bold === 'normal' ? 'bold' : 'normal';
    SpanAdd();
});

document.getElementById('italics').addEventListener('click', () => {
    italic = italic === 'normal' ? 'italic' : 'normal';
    SpanAdd();
});

document.getElementById('underline').addEventListener('click', () => {
    classUnderline = classUnderline === '' ? ' text-decoration-underline' : '';
    SpanAdd();
});

document.getElementById('stikethrough').addEventListener('click', () => {
    classStike = classStike === "" ? ' text-decoration-line-through' : '';
    SpanAdd();
    document.getElementById('list').style.display = 'none';
});

document.getElementById('font').addEventListener('change', () => {
    font = document.getElementById('font').value;
    SpanAdd();
});

document.querySelectorAll('#size_list li').forEach((item) => {
    item.addEventListener('click', () => {
        sizes = item.getAttribute('data-size');
        document.getElementById('size_list').style.display = 'none';
        SpanAdd();
    });
});

document.querySelectorAll('.select_b').forEach((item) => {
    item.addEventListener('click', () => {
        backColor = item.style.backgroundColor;
        document.getElementById('color_list').style.display = 'none';
        SpanAdd();
    });
});

document.querySelectorAll('.select_t').forEach((item) => {
    item.addEventListener('click', () => {
        color = item.style.backgroundColor;
        document.getElementById('color_list').style.display = 'none';
        SpanAdd();
    });
});

if (typeof EmojiButton !== 'undefined') {
    const picker = new EmojiButton();
    picker.on('emoji', emoji => {
        if (!lastFocusedSpan) {
            lastFocusedSpan = document.querySelector('#EditableDiv span');
        }
        if (lastFocusedSpan) {
            lastFocusedSpan.textContent += emoji;
            moveCaretToEnd(lastFocusedSpan);
            saveState();
            redoStack = [];
        }
    });

    document.querySelector('#emoji_btn').addEventListener('click', () => {
        picker.togglePicker(document.querySelector('#emoji_btn'));
    });
}

document.getElementById('undo_btn').addEventListener('click', undo);
document.getElementById('redo_btn').addEventListener('click', redo);

const editableRoot = document.getElementById('EditableDiv');
editableRoot.addEventListener('input', () => {
    saveState();
    redoStack = [];
});

editableRoot.addEventListener('focusin', (event) => {
    if (event.target.tagName === 'SPAN') {
        lastFocusedSpan = event.target;
        editableDiv = event.target.parentElement;
    }
});

document.getElementById('apply_link').addEventListener('click', () => {
    let text = document.getElementById('text').value;
    let link = document.getElementById('links').value;
    if (!lastFocusedSpan) {
        lastFocusedSpan = document.querySelector('#EditableDiv span');
    }
    if (lastFocusedSpan && link) {
        const link_element = document.createElement('a');
        link_element.href = link;
        link_element.target = '_blank';
        link_element.rel = 'noopener noreferrer';
        link_element.textContent = text ? text : link;
        lastFocusedSpan.appendChild(link_element);
    }
    document.getElementById('link').style.display = 'none';
});

editableRoot.addEventListener('keydown', (event) => {
    if (!lastFocusedSpan || !lastFocusedSpan.parentElement) return;
    let focusedSpan = lastFocusedSpan;
    let parentElements = focusedSpan.parentElement;
    let spanElements = parentElements.children;
    let nextParent = parentElements.nextSibling;
    let prevParent = parentElements.previousSibling;
    let spanIndex = Array.prototype.indexOf.call(spanElements, focusedSpan);

    if (focusedSpan.tagName === 'SPAN') {
        const sel = window.getSelection();
        if (!sel.rangeCount) return;
        const range = sel.getRangeAt(0);

        switch (event.key) {
            case 'ArrowLeft':
                if (spanIndex === 0 && range.startOffset === 0 && prevParent && prevParent.lastChild) {
                    const lastSpan = prevParent.lastChild;
                    lastSpan.focus();
                    moveCaretToEnd(lastSpan);
                    lastFocusedSpan = lastSpan;
                } else if (range.startOffset === 0 && focusedSpan.previousSibling) {
                    event.preventDefault();
                    const prevSpan = focusedSpan.previousSibling;
                    prevSpan.focus();
                    moveCaretToEnd(prevSpan);
                    lastFocusedSpan = prevSpan;
                }
                break;
            case 'ArrowRight':
                if (spanIndex === (spanElements.length - 1) && range.endOffset === range.endContainer.textContent.length && nextParent && nextParent.firstChild) {
                    const firstSpan = nextParent.firstChild;
                    firstSpan.focus();
                    moveCaretToStart(firstSpan);
                    lastFocusedSpan = firstSpan;
                } else if (range.startOffset === focusedSpan.textContent.length && focusedSpan.nextSibling) {
                    event.preventDefault();
                    const nextSpan = focusedSpan.nextSibling;
                    nextSpan.focus();
                    moveCaretToStart(nextSpan);
                    lastFocusedSpan = nextSpan;
                }
                break;
            case 'Backspace':
                if (spanIndex === 0 && range.startOffset === 0 && focusedSpan.textContent.length === 0 && prevParent && prevParent.lastChild) {
                    event.preventDefault();
                    const targetSpan = prevParent.lastChild;
                    parentElements.remove();
                    targetSpan.focus();
                    moveCaretToEnd(targetSpan);
                    lastFocusedSpan = targetSpan;
                } else if (focusedSpan.textContent.length === 0 && focusedSpan.previousSibling) {
                    event.preventDefault();
                    const prevSpan = focusedSpan.previousSibling;
                    focusedSpan.remove();
                    prevSpan.focus();
                    moveCaretToEnd(prevSpan);
                    lastFocusedSpan = prevSpan;
                    saveState();
                } else if (range.startOffset === 0 && focusedSpan.previousSibling) {
                    event.preventDefault();
                    const prevSpan = focusedSpan.previousSibling;
                    prevSpan.focus();
                    moveCaretToEnd(prevSpan);
                    lastFocusedSpan = prevSpan;
                    saveState();
                }
                break;
            default:
                break;
        }
    }
});

function moveCaretToEnd(element) {
    const range = document.createRange();
    const sel = window.getSelection();
    range.selectNodeContents(element);
    range.collapse(false);
    sel.removeAllRanges();
    sel.addRange(range);
    element.focus();
}

function moveCaretToStart(element) {
    const range = document.createRange();
    const sel = window.getSelection();
    range.selectNodeContents(element);
    range.collapse(true);
    sel.removeAllRanges();
    sel.addRange(range);
    element.focus();
}

document.getElementById('Mail_content').addEventListener('click', function () {
    const editableDivs = document.querySelectorAll('#EditableDiv > div');
    if (editableDivs.length > 0) {
        const lastDiv = editableDivs[editableDivs.length - 1];
        const spans = lastDiv.querySelectorAll('span');
        if (spans.length > 0) {
            const lastSpan = spans[spans.length - 1];
            const range = document.createRange();
            const sel = window.getSelection();
            range.setStart(lastSpan, lastSpan.childNodes.length);
            range.collapse(true);
            sel.removeAllRanges();
            sel.addRange(range);
            lastSpan.focus();
            lastFocusedSpan = lastSpan;
        }
    }
});

function sidebar_toggle() {
    const compose_btn = document.getElementById('compose_btn');
    const inbox = document.getElementById('inboxBtn');
    const starred = document.getElementById('starredBtn');
    const snoozed = document.getElementById('snoozedBtn');
    const sent = document.getElementById('sentBtn');
    const drafts = document.getElementById('draftsBtn');
    const more_b = document.getElementById('more_b');
    const more = document.getElementById('more');
    const important = document.getElementById('importantBtn');
    const chats = document.getElementById('chatsBtn');
    const scheduled = document.getElementById('scheduledBtn');
    const all_mail = document.getElementById('all_mailBtn');
    const spam = document.getElementById('spamBtn');
    const trash = document.getElementById('trashBtn');
    const cat = document.getElementById('cat');
    const categories = document.getElementById('categories');
    const social = document.getElementById('socialBtn');
    const updates = document.getElementById('updatesBtn');
    const forums = document.getElementById('forumsBtn');
    const promotions = document.getElementById('promotionsBtn');
    const manage_labels = document.getElementById('manage_labels');
    const create_labels = document.getElementById('create_labels');
    const labels_c = document.getElementById('labels_c');
    const sidebar = document.getElementById('sidebar');

    if (sidebar.style.maxWidth == 'none' || sidebar.style.maxWidth == '') {
        compose_btn.innerHTML = '<i class="bi bi-pencil me-2" style="font-size: 125%;" ></i>';
        compose_btn.style.width = '45px';
        inbox.innerHTML = '<i class="bi bi-image me-2"></i>';
        starred.innerHTML = '<i class="bi bi-star me-2"></i>';
        snoozed.innerHTML = '<i class="bi bi-clock me-2"></i>';
        sent.innerHTML = '<i class="bi bi-arrow-up-right-circle me-2"></i>';
        drafts.innerHTML = '<i class="bi bi-file-earmark me-2"></i>';
        important.innerHTML = '<i class="bi bi-envelope-fill me-2"></i>';
        chats.innerHTML = '<i class="bi bi-chat-left-text me-2"></i>';
        scheduled.innerHTML = '<i class="bi bi-calendar3 me-2"></i>';
        all_mail.innerHTML = '<i class="bi bi-inboxes-fill me-2"></i>';
        spam.innerHTML = '<i class="bi bi-exclamation-diamond me-2"></i>';
        trash.innerHTML = '<i class="bi bi-trash me-2"></i>';
        social.innerHTML = '<i class="bi bi-person me-2"></i>';
        updates.innerHTML = '<i class="bi bi-exclamation-circle me-2"></i>';
        forums.innerHTML = '<i class="bi bi-chat-square me-2"></i>';
        promotions.innerHTML = '<i class="bi bi-tag me-2"></i>';
        manage_labels.innerHTML = '<i class="bi bi-gear-wide-connected me-2"></i>';
        create_labels.innerHTML = '<i class="bi bi-plus-circle me-2"></i>';
        labels_c.innerHTML = '<i class="bi bi-plus-circle" style="font-size: large;font-weight:bold;"></i>';
        sidebar.style.maxWidth = '55px';
        more_b.innerHTML = (more.style.display == 'none' || more.style.display == "")
            ? '<i class="bi bi-arrow-bar-down me-2"></i>'
            : '<i class="bi bi-arrow-bar-up me-2"></i>';
        cat.innerHTML = (categories.style.display == 'none' || categories.style.display == '')
            ? "<i class='bi bi-caret-down-fill me-2'></i>"
            : "<i class='bi bi-caret-up-fill me-2'></i>";
    } else {
        compose_btn.innerHTML = '<i class="bi bi-pencil me-2" style="font-size: 125%;" ></i>Compose';
        compose_btn.style.width = '120px';
        inbox.innerHTML = '<i class="bi bi-image me-2"></i>Inbox';
        starred.innerHTML = '<i class="bi bi-star me-2"></i>Starred';
        snoozed.innerHTML = '<i class="bi bi-clock me-2"></i>Snoozed';
        sent.innerHTML = '<i class="bi bi-arrow-up-right-circle me-2"></i>Sent';
        drafts.innerHTML = '<i class="bi bi-file-earmark me-2"></i>Drafts';
        important.innerHTML = '<i class="bi bi-envelope-fill me-2"></i>Important';
        chats.innerHTML = '<i class="bi bi-chat-left-text me-2"></i>Chats';
        scheduled.innerHTML = '<i class="bi bi-calendar3 me-2"></i>Scheduled';
        all_mail.innerHTML = '<i class="bi bi-inboxes-fill me-2"></i>All Mail';
        spam.innerHTML = '<i class="bi bi-exclamation-diamond me-2"></i>Spam';
        trash.innerHTML = '<i class="bi bi-trash me-2"></i>Trash';
        social.innerHTML = '<i class="bi bi-person me-2"></i>Social';
        updates.innerHTML = '<i class="bi bi-exclamation-circle me-2"></i>Updates';
        forums.innerHTML = '<i class="bi bi-chat-square me-2"></i>Forums';
        promotions.innerHTML = '<i class="bi bi-tag me-2"></i>Promotions';
        manage_labels.innerHTML = '<i class="bi bi-gear-wide-connected me-2"></i>Manage Labels';
        create_labels.innerHTML = '<i class="bi bi-plus-circle me-2"></i>Create new Label';
        labels_c.innerHTML = 'Labels<i class="bi bi-plus-circle ms-2" style="font-size: large;font-weight:bold;"></i>';
        sidebar.style.maxWidth = 'none';
        more_b.innerHTML = (more.style.display == 'none' || more.style.display == "")
            ? '<i class="bi bi-arrow-bar-down me-2"></i>More'
            : '<i class="bi bi-arrow-bar-up me-2"></i>Less';
        if (categories.style.display == 'none' || categories.style.display == '') {
            cat.style.fontWeight = 'bold';
            cat.innerHTML = "<i class='bi bi-caret-down-fill me-2'></i>Categories";
        } else {
            cat.style.fontWeight = '380';
            cat.innerHTML = "<i class='bi bi-caret-up-fill me-2'></i>Categories";
        }
    }
}

function change() {
    const inputs = document.querySelectorAll('.in');
    const checkbox = document.querySelectorAll('.check');
    const filter = document.getElementById('filter');
    const anyChecked = Array.from(checkbox).some(cb => cb.checked);
    const anyFilled = Array.from(inputs).some(input => input.value.trim() !== "");
    if (anyFilled || anyChecked) {
        filter.removeAttribute('disabled');
        filter.style.color = 'grey';
        filter.style.fontWeight = 'bold';
    } else {
        filter.setAttribute('disabled', 'disabled');
        filter.style.color = 'lightgrey';
        filter.style.fontWeight = 'normal';
    }
}

function toggle(element) {
    var toggles = document.getElementsByClassName('toggle');
    for (let i = 0; i < toggles.length; i++) {
        toggles[i].style.backgroundColor = 'rgb(244, 245, 245)';
        toggles[i].style.fontWeight = 'normal';
        toggles[i].style.fontSize = '13px';
    }
    element.style.fontWeight = '500';
    element.style.backgroundColor = 'rgb(189, 220, 255)';
    element.style.fontSize = '14px';
}

function select_b(element) {
    var selects_b = document.getElementsByClassName('select_b');
    for (let i = 0; i < selects_b.length; i++) {
        selects_b[i].style.border = 'none';
        selects_b[i].innerHTML = '';
        selects_b[i].style.outline = 'none';
    }
    element.style.border = '1px solid white';
    element.style.outline = '1.5px solid black';
}

function select_t(element) {
    var selects_t = document.getElementsByClassName('select_t');
    for (let i = 0; i < selects_t.length; i++) {
        selects_t[i].style.border = 'none';
        selects_t[i].innerHTML = '';
        selects_t[i].style.outline = 'none';
    }
    element.style.border = '1px solid white';
    element.style.outline = '1.5px solid black';
}

function toggle_more() {
    const more = document.getElementById('more');
    const label = document.getElementById('label');
    const more_b = document.getElementById('more_b');
    const sidebar = document.getElementById('sidebar');
    if (sidebar.style.maxWidth == 'none' || sidebar.style.maxWidth == '') {
        if (more.style.display == 'none' || more.style.display == "") {
            more.style.display = 'block';
            label.style.display = 'none';
            more_b.innerHTML = '<i class="bi bi-arrow-bar-up me-2"></i>Less';
        } else {
            more.style.display = 'none';
            label.style.display = 'block';
            more_b.innerHTML = '<i class="bi bi-arrow-bar-down me-2"></i>More';
        }
    } else {
        if (more.style.display == 'none' || more.style.display == "") {
            more.style.display = 'block';
            label.style.display = 'none';
            more_b.innerHTML = '<i class="bi bi-arrow-bar-up me-2"></i>';
        } else {
            more.style.display = 'none';
            label.style.display = 'block';
            more_b.innerHTML = '<i class="bi bi-arrow-bar-down me-2"></i>';
        }
    }
    const categories = document.getElementById('categories');
    if (categories.style.display == 'block') {
        categories.style.display = 'none';
    }
}

function toggle_cat() {
    const categories = document.getElementById('categories');
    const cat = document.getElementById('cat');
    const sidebar = document.getElementById('sidebar');
    if (sidebar.style.maxWidth == 'none' || sidebar.style.maxWidth == '') {
        if (categories.style.display == 'none' || categories.style.display == '') {
            categories.style.display = "block";
            cat.style.fontWeight = '380';
            cat.innerHTML = "<i class='bi bi-caret-up-fill me-2'></i>Categories";
        } else {
            categories.style.display = 'none';
            cat.style.fontWeight = 'bold';
            cat.innerHTML = "<i class='bi bi-caret-down-fill me-2'></i>Categories";
        }
    } else {
        if (categories.style.display == 'none' || categories.style.display == '') {
            categories.style.display = "block";
            cat.style.fontWeight = '380';
            cat.innerHTML = "<i class='bi bi-caret-up-fill me-2'></i>";
        } else {
            categories.style.display = 'none';
            cat.style.fontWeight = 'bold';
            cat.innerHTML = "<i class='bi bi-caret-down-fill me-2'></i>";
        }
    }
}

document.getElementById('attach').addEventListener('change', function (event) {
    const fileList = event.target.files;
    const attach_list = document.getElementById('attach_list');

    for (let i = 0; i < fileList.length; i++) {
        const fileName = document.createElement('div');
        fileName.className = 'me-2 mb-1 p-1 ps-2';
        fileName.style.position = 'relative';
        fileName.style.width = '300px';
        fileName.style.backgroundColor = 'rgb(238, 238, 238)';
        fileName.textContent = fileList[i].name;
        attach_list.appendChild(fileName);

        const close = document.createElement('i');
        close.className = 'bi bi-x';
        close.style.position = 'absolute';
        close.style.right = '3%';
        close.style.cursor = 'pointer';
        close.onclick = function () {
            attach_list.removeChild(fileName);
        };
        fileName.appendChild(close);
    }
});

const items = document.querySelectorAll('#size_list li');
items.forEach(item => {
    item.addEventListener('click', () => {
        items.forEach(i => i.querySelector('.fa-check').style.display = 'none');
        item.querySelector('.fa-check').style.display = 'block';
    });
});

const signature = document.querySelectorAll('#signature_list li');
signature.forEach(item => {
    item.addEventListener('click', () => {
        signature.forEach(i => i.querySelector('.fa-check').style.display = 'none');
        item.querySelector('.fa-check').style.display = 'block';
    });
});

const EditableDiv = document.getElementById('EditableDiv');
document.getElementById('left1').addEventListener('click', () => {
    EditableDiv.style.textAlign = 'left';
    document.getElementById('align_list').style.display = 'none';
});

document.getElementById('center1').addEventListener('click', () => {
    EditableDiv.style.textAlign = 'center';
    document.getElementById('align_list').style.display = 'none';
});

document.getElementById('right1').addEventListener('click', () => {
    EditableDiv.style.textAlign = 'right';
    document.getElementById('align_list').style.display = 'none';
});

document.getElementById('compose_btn').addEventListener('click', () => {
    const compose = document.getElementById('compose');
    compose.style.display = 'block';
    compose.style.bottom = '2%';
});

document.getElementById('composeClose').addEventListener('click', () => {
    document.getElementById('compose').style.display = 'none';
    document.getElementById('dark').style.display = 'none';
});

document.getElementById('minimize').addEventListener('click', () => {
    const compose = document.getElementById('compose');
    if (compose.style.bottom == '2%' || compose.style.bottom == '') {
        compose.style.bottom = '-370px';
    } else {
        compose.style.bottom = '2%';
    }
});

document.getElementById('expand').addEventListener('click', () => {
    const dark = document.getElementById('dark');
    const compose = document.getElementById('compose');
    if (dark.style.display == 'none') {
        dark.style.display = 'block';
        compose.style.height = '90%';
        compose.style.width = '80%';
        compose.style.bottom = '5%';
        compose.style.right = '10%';
    } else {
        dark.style.display = 'none';
        compose.style.height = '415px';
        compose.style.width = '370px';
        compose.style.right = '10%';
        compose.style.bottom = '2%';
    }
});

function blue(element) {
    let none = document.getElementsByClassName('blue');
    for (let i = 0; i < none.length; i++) {
        none[i].style.display = 'none';
    }
    var blues = element.querySelector('.blue');
    if (blues) blues.style.display = 'block';
}

function mailBody(element) {
    document.getElementById('MailBody').style.display = 'block';
    document.getElementById('displayMail').style.display = 'none';
    let header = element.querySelector('.mailHeader1').innerHTML;
    let body = element.querySelector('.mailBody1').innerHTML;
    document.getElementById('mailheader').innerHTML = header;
    document.getElementById('mailBody').innerHTML = body;

    let readId = element.querySelector('.readId').textContent.trim();
    window.CURRENT_OPEN_EMAIL_ID = readId;
    if (window.MAIL_DATA) {
        const mail = window.MAIL_DATA.find(m => m.id === readId);
        if (mail && mail.unread) {
            mail.unread = false;
            window.renderAllFolders();
        }
    }
}

function displayMailHide() {
    document.getElementById('displayMail').style.display = 'block';
    document.getElementById('MailBody').style.display = 'none';
    window.CURRENT_OPEN_EMAIL_ID = null;
}

document.getElementById('refreshBtn').addEventListener('click', function () {
    if (typeof window.renderAllFolders === 'function') {
        window.renderAllFolders();
        window.showToast('Inbox refreshed');
    }
});
