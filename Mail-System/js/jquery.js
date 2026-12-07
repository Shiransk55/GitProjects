$(document).ready(function () {
    const ALL_CONTAINERS = '#primary1,#promotions1,#social1,#updates1,#starred1,#snoozed1,#sent1,#drafts1,#important1,#chats1,#scheduled1,#allMail1,#spam1,#trash1,#forums1';

    function showFolder(folderId) {
        $(ALL_CONTAINERS).hide();
        $('#' + folderId).show();
        window.ACTIVE_FOLDER = folderId;
        $('#MailBody').hide();
        $('#displayMail').show();
    }

    $('#align_b').click(function (event) {
        $('#align_list').toggle();
        $('#size_list,#color_list,#search_form,#signature_list,#list').hide();
        event.stopPropagation();
    });

    $('#size_b').click(function (event) {
        $('#size_list').toggle();
        $('#align_list,#color_list,#search_form,#list,#signature_list').hide();
        event.stopPropagation();
    });

    $('#color_b').click(function (event) {
        $('#color_list').toggle();
        $('#align_list,#size_list,#search_form,#list,#signature_list').hide();
        event.stopPropagation();
    });

    $('#search_f').click(function (event) {
        $('#search_form').toggle();
        $('#align_list,#size_list,#color_list,#list,#signature_list').hide();
        event.stopPropagation();
    });

    $('#list_b').click(function (event) {
        $('#list').toggle();
        $('#align_list,#size_list,#color_list,#search_form,#signature_list').hide();
        event.stopPropagation();
    });

    $('#signature').click(function (event) {
        $('#signature_list').toggle();
        $('#align_list,#size_list,#color_list,#search_form,#list').hide();
        event.stopPropagation();
    });

    $('#format_b').click(function (event) {
        $('#format_list').toggle();
        event.stopPropagation();
    });

    $('#format_b2').click(function (event) {
        $('#format_list').hide();
        event.stopPropagation();
    });

    $('#attach_b').click(function (event) {
        $('#attach').click();
        event.stopPropagation();
    });

    $('#link_btn').click(function (event) {
        $('#link').toggle();
        event.stopPropagation();
    });

    $('#threeDot').click(function (event) {
        $('#threeDotlist').toggle();
        event.stopPropagation();
    });

    $('#mailMove').click(function (event) {
        $('#mailMovelist').toggle();
        event.stopPropagation();
    });

    $(document).click(function (event) {
        if (!$(event.target).closest('#align_list, #size_list, #color_list,#search_form,#list,#signature_list,#threeDotlist,#mailMovelist,#allMailList,#link,#link_btn').length) {
            $('#align_list, #size_list, #color_list,#search_form,#list,#signature_list,#threeDotlist,#mailMovelist,#allMailList,#link').hide();
        }
    });

    $('#links').on('input change', function () {
        var links = $('#links').val();
        if (links) {
            $('#apply_link').removeAttr('disabled');
            $('#apply_link').css('color', 'rgb(0, 170, 255)');
        } else {
            $('#apply_link').attr('disabled', true);
            $('#apply_link').css('color', 'rgb(211, 211, 211)');
        }
    });

    // Category tabs & Sidebar navigation
    $('#primaryBtn1').click(function () { showFolder('primary1'); });
    $('#promotionsBtn1').click(function () { showFolder('promotions1'); });
    $('#socialBtn1').click(function () { showFolder('social1'); });
    $('#updatesBtn1').click(function () { showFolder('updates1'); });

    $('#inboxBtn').click(function () {
        showFolder('primary1');
        $('.blue').css('display', 'none');
        $('#primaryBtn1').find('.blue').css('display', 'block');
    });

    $('#starredBtn').click(function () { showFolder('starred1'); });
    $('#snoozedBtn').click(function () { showFolder('snoozed1'); });
    $('#sentBtn').click(function () { showFolder('sent1'); });
    $('#draftsBtn').click(function () { showFolder('drafts1'); });
    $('#importantBtn').click(function () { showFolder('important1'); });
    $('#chatsBtn').click(function () { showFolder('chats1'); });
    $('#scheduledBtn').click(function () { showFolder('scheduled1'); });
    $('#all_mailBtn').click(function () { showFolder('allMail1'); });
    $('#spamBtn').click(function () { showFolder('spam1'); });
    $('#trashBtn').click(function () { showFolder('trash1'); });

    $('#socialBtn').click(function () {
        showFolder('social1');
        $('.blue').css('display', 'none');
        $('#socialBtn1').find('.blue').css('display', 'block');
    });

    $('#updatesBtn').click(function () {
        showFolder('updates1');
        $('.blue').css('display', 'none');
        $('#updatesBtn1').find('.blue').css('display', 'block');
    });

    $('#forumsBtn').click(function () { showFolder('forums1'); });

    $('#promotionsBtn').click(function () {
        showFolder('promotions1');
        $('.blue').css('display', 'none');
        $('#promotionsBtn1').find('.blue').css('display', 'block');
    });

    $('#starredBtn,#snoozedBtn,#sentBtn,#draftsBtn,#importantBtn,#chatsBtn,#scheduledBtn,#all_mailBtn,#spamBtn,#trashBtn,#forumsBtn').click(function () {
        $('.blue').css('display', 'none');
    });

    // Helper to get checked email IDs in the currently visible folder
    function getCheckedIds() {
        const ids = [];
        $('#' + window.ACTIVE_FOLDER + ' .checkmail:checked').each(function () {
            ids.push($(this).siblings('.emailId').text());
        });
        return ids;
    }

    function moveEmailsToLabel(ids, targetLabel) {
        if (!ids.length) return;
        ids.forEach(id => {
            const mail = window.MAIL_DATA.find(m => m.id === id);
            if (!mail) return;
            if (targetLabel === 'TRASH') {
                if (mail.labels.includes('TRASH')) {
                    window.MAIL_DATA = window.MAIL_DATA.filter(m => m.id !== id);
                } else {
                    mail.labels = ['TRASH'];
                }
            } else if (targetLabel === 'SPAM') {
                mail.labels = ['SPAM'];
            } else if (targetLabel === 'INBOX') {
                mail.labels = mail.labels.filter(l => l !== 'SPAM' && l !== 'TRASH');
                if (!mail.labels.includes('INBOX')) mail.labels.push('INBOX');
            } else {
                mail.labels = mail.labels.filter(l => l !== 'SPAM' && l !== 'TRASH');
                if (!mail.labels.includes('INBOX')) mail.labels.push('INBOX');
                if (!mail.labels.includes(targetLabel)) mail.labels.push(targetLabel);
            }
        });
        window.renderAllFolders();
    }

    // Star / Unstar (delegated)
    $(document).on('click', '.star', function (e) {
        e.stopPropagation();
        const id = $(this).siblings('.emailId').text();
        const mail = window.MAIL_DATA.find(m => m.id === id);
        if (mail) {
            mail.starred = !mail.starred;
            if (mail.starred && !mail.labels.includes('STARRED')) {
                mail.labels.push('STARRED');
            } else if (!mail.starred) {
                mail.labels = mail.labels.filter(l => l !== 'STARRED');
            }
            window.renderAllFolders();
            window.showToast(mail.starred ? 'Conversation starred' : 'Star removed');
        }
    });

    // Checkbox change (delegated)
    $(document).on('change', '.checkmail', function () {
        if ($('#' + window.ACTIVE_FOLDER + ' .checkmail:checked').length > 0) {
            $('#MailBodyHead').show();
            $('#threeDot').hide();
        } else {
            $('#MailBodyHead').hide();
            $('#threeDot').show();
        }
    });

    $(document).on('click', '.checkmail', function (event) {
        event.stopPropagation();
    });

    // Hover action buttons (delegated)
    $(document).on('mouseenter', '.mainMailBody', function () {
        $(this).find('.mailDate').hide();
        $(this).find('.mailEdit').show();
    }).on('mouseleave', '.mainMailBody', function () {
        $(this).find('.mailDate').show();
        $(this).find('.mailEdit').hide();
    });

    // Bulk Unread
    $('#unread').click(function () {
        const ids = getCheckedIds();
        ids.forEach(id => {
            const mail = window.MAIL_DATA.find(m => m.id === id);
            if (mail) mail.unread = true;
        });
        window.renderAllFolders();
        window.showToast('Marked as unread');
    });

    // Bulk Delete
    $('#Delete').click(function () {
        const ids = getCheckedIds();
        moveEmailsToLabel(ids, 'TRASH');
        window.showToast('Moved to Trash');
    });

    // Single row quick actions (delegated)
    $(document).on('click', '.markUnread', function (e) {
        e.stopPropagation();
        const id = $(this).closest('.mailEdit').find('.readId').text();
        const mail = window.MAIL_DATA.find(m => m.id === id);
        if (mail) mail.unread = true;
        window.renderAllFolders();
        window.showToast('Marked as unread');
    });

    $(document).on('click', '.markRead', function (e) {
        e.stopPropagation();
        const id = $(this).closest('.mailEdit').find('.readId').text();
        const mail = window.MAIL_DATA.find(m => m.id === id);
        if (mail) mail.unread = false;
        window.renderAllFolders();
        window.showToast('Marked as read');
    });

    $(document).on('click', '.markDelete', function (e) {
        e.stopPropagation();
        const id = $(this).closest('.mailEdit').find('.readId').text();
        moveEmailsToLabel([id], 'TRASH');
        window.showToast('Moved to Trash');
    });

    // Mark all as read
    $('#readAll').click(function () {
        window.MAIL_DATA.forEach(m => { m.unread = false; });
        $('#threeDotlist').hide();
        window.renderAllFolders();
        window.showToast('All messages marked as read');
    });

    // Move to label
    $('.label').click(function () {
        const labelMap = {
            inbox: 'INBOX',
            social: 'CATEGORY_SOCIAL',
            updates: 'CATEGORY_UPDATES',
            promotions: 'CATEGORY_PROMOTIONS',
            forums: 'CATEGORY_FORUMS',
            important: 'IMPORTANT',
            spam: 'SPAM',
            trash: 'TRASH'
        };
        const target = labelMap[$(this).attr('id')];
        if (!target) return;
        const ids = getCheckedIds();
        moveEmailsToLabel(ids, target);
        $('#mailMovelist').hide();
        window.showToast('Moved to ' + $(this).text());
    });

    // Detail view toolbar actions
    $('#detailDelete').click(function () {
        if (!window.CURRENT_OPEN_EMAIL_ID) return;
        moveEmailsToLabel([window.CURRENT_OPEN_EMAIL_ID], 'TRASH');
        displayMailHide();
        window.showToast('Moved to Trash');
    });

    $('#detailSpam').click(function () {
        if (!window.CURRENT_OPEN_EMAIL_ID) return;
        moveEmailsToLabel([window.CURRENT_OPEN_EMAIL_ID], 'SPAM');
        displayMailHide();
        window.showToast('Reported as spam');
    });

    $('#detailArchive').click(function () {
        if (!window.CURRENT_OPEN_EMAIL_ID) return;
        const mail = window.MAIL_DATA.find(m => m.id === window.CURRENT_OPEN_EMAIL_ID);
        if (mail) {
            mail.labels = mail.labels.filter(l => l !== 'INBOX');
            window.renderAllFolders();
        }
        displayMailHide();
        window.showToast('Conversation archived');
    });

    $('#detailUnread').click(function () {
        if (!window.CURRENT_OPEN_EMAIL_ID) return;
        const mail = window.MAIL_DATA.find(m => m.id === window.CURRENT_OPEN_EMAIL_ID);
        if (mail) {
            mail.unread = true;
            window.renderAllFolders();
        }
        displayMailHide();
        window.showToast('Marked as unread');
    });

    // Compose submit (pure client-side)
    $('#compose_form').on('submit', function (e) {
        e.preventDefault();
        const to = $('#to').val().trim();
        const subject = $('#subject').val().trim();
        const htmlContent = $('#EditableDiv').html();
        const plainText = $('#EditableDiv').text().trim() || '(No content)';

        const newId = 'msg-' + Date.now();
        const now = new Date();
        const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

        window.MAIL_DATA.unshift({
            id: newId,
            from: 'To: ' + to,
            fromFull: 'Me <you@example.com> to ' + to,
            subject: subject,
            body: plainText.slice(0, 140),
            rawbody: htmlContent || '<p>' + plainText + '</p>',
            date: timeStr,
            dates: now.toDateString() + ', ' + timeStr,
            unread: false,
            starred: false,
            labels: ['SENT']
        });

        window.renderAllFolders();
        $('#to').val('');
        $('#subject').val('');
        $('#EditableDiv').html('<div id="DNo0"><span id="No0" contenteditable="true" style="font-family: Arial; font-size: 12px; color: black; background-color: white;" tabindex="0"></span></div>');
        $('#attach_list').empty();
        $('#compose').hide();
        $('#dark').hide();
        window.showToast('Message sent to ' + to);
    });

    // Live Search & Advanced Search
    $('#search').on('input', function () {
        const q = $(this).val().trim().toLowerCase();
        if (!q) {
            window.renderAllFolders();
            return;
        }
        window.renderAllFolders(m =>
            m.from.toLowerCase().includes(q) ||
            m.fromFull.toLowerCase().includes(q) ||
            m.subject.toLowerCase().includes(q) ||
            m.body.toLowerCase().includes(q)
        );
    });

    $('#advanced_search_form').on('submit', function (e) {
        e.preventDefault();
        const fromQ = $('#fromS').val().trim().toLowerCase();
        const subjectQ = $('#subjectS').val().trim().toLowerCase();
        const hasQ = $('#has').val().trim().toLowerCase();
        const doesntQ = $('#doesnt').val().trim().toLowerCase();
        const scope = $('#search_scope').val();

        if (scope) {
            showFolder(scope + '1');
        }

        window.renderAllFolders(m => {
            const fullText = (m.from + ' ' + m.fromFull + ' ' + m.subject + ' ' + m.body).toLowerCase();
            if (fromQ && !m.fromFull.toLowerCase().includes(fromQ)) return false;
            if (subjectQ && !m.subject.toLowerCase().includes(subjectQ)) return false;
            if (hasQ && !fullText.includes(hasQ)) return false;
            if (doesntQ && fullText.includes(doesntQ)) return false;
            return true;
        });

        $('#search_form').hide();
        window.showToast('Search filters applied');
    });

    $('#resetSearchBtn').click(function () {
        $('#advanced_search_form')[0].reset();
        $('#search').val('');
        window.renderAllFolders();
        change();
    });

    // Selection Dropdown
    $('#allMailBtn').click(function (event) {
        event.stopPropagation();
        $('#allMailList').toggle();
    });

    function syncBulkToolbar() {
        if ($('#' + window.ACTIVE_FOLDER + ' .checkmail:checked').length > 0) {
            $('#MailBodyHead').show();
            $('#threeDot').hide();
        } else {
            $('#MailBodyHead').hide();
            $('#threeDot').show();
        }
    }

    $('#all,#checkAll').click(function (event) {
        event.stopPropagation();
        const isChecked = this.id === 'all' ? true : $('#checkAll').is(':checked');
        $('#allMailList').hide();
        $('#' + window.ACTIVE_FOLDER + ' .checkmail').prop('checked', isChecked);
        $('#checkAll').prop('checked', isChecked);
        syncBulkToolbar();
    });

    $('#none').click(function (event) {
        event.stopPropagation();
        $('#allMailList').hide();
        $('#' + window.ACTIVE_FOLDER + ' .checkmail').prop('checked', false);
        $('#checkAll').prop('checked', false);
        syncBulkToolbar();
    });

    $('#allRead').click(function (event) {
        event.stopPropagation();
        $('#' + window.ACTIVE_FOLDER + ' .checkmail').prop('checked', false);
        $('#allMailList').hide();
        $('#' + window.ACTIVE_FOLDER + ' .readSelect .checkmail').prop('checked', true);
        $('#checkAll').prop('checked', true);
        syncBulkToolbar();
    });

    $('#allUnread').click(function (event) {
        event.stopPropagation();
        $('#' + window.ACTIVE_FOLDER + ' .checkmail').prop('checked', false);
        $('#allMailList').hide();
        $('#' + window.ACTIVE_FOLDER + ' .unreadSelect .checkmail').prop('checked', true);
        $('#checkAll').prop('checked', true);
        syncBulkToolbar();
    });

    $('#allStarred').click(function (event) {
        event.stopPropagation();
        $('#' + window.ACTIVE_FOLDER + ' .checkmail').prop('checked', false);
        $('#allMailList').hide();
        $('#' + window.ACTIVE_FOLDER + ' .starSelect .checkmail').prop('checked', true);
        $('#checkAll').prop('checked', true);
        syncBulkToolbar();
    });

    $('#allUnstarred').click(function (event) {
        event.stopPropagation();
        $('#' + window.ACTIVE_FOLDER + ' .checkmail').prop('checked', false);
        $('#allMailList').hide();
        $('#' + window.ACTIVE_FOLDER + ' .unstarSelect .checkmail').prop('checked', true);
        $('#checkAll').prop('checked', true);
        syncBulkToolbar();
    });
});
