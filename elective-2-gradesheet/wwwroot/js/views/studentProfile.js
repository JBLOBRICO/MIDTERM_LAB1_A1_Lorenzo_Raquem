// studentprofile.js

// Toast Display Function
function showToast(message, type) {
    const toastElement = document.getElementById('liveToast');
    const toastHeader = document.getElementById('toastHeader');
    const toastBody = document.getElementById('toastBody');

    // Clear previous classes
    toastElement.classList.remove('text-bg-success', 'text-bg-info', 'text-bg-danger');

    toastBody.textContent = message;
    toastElement.classList.add('text-bg-' + type);

    // Set header text (capitalize)
    toastHeader.textContent = type.charAt(0).toUpperCase() + type.slice(1);

    const toast = new bootstrap.Toast(toastElement);
    toast.show();
}

// Modal Logic for Edit/Add Activity
function initEditActivityModal() {
    const editModal = document.getElementById('editActivityModal');

    if (!editModal) return;

    const tagSelect = editModal.querySelector('#editTag');
    const otherTagContainer = editModal.querySelector('#otherTagContainer');
    const otherTagInput = editModal.querySelector('#otherTag');

    const githubLinkContainer = editModal.querySelector('#githubLinkContainer');
    const periodContainer = editModal.querySelector('#periodContainer');
    const tagContainer = editModal.querySelector('#tagContainer');
    const maxPointsContainer = editModal.querySelector('#maxPointsContainer');
    const statusContainer = editModal.querySelector('#statusContainer');

    tagSelect.addEventListener('change', function () {
        if (this.value === 'Other') {
            otherTagContainer.style.display = 'block';
            otherTagInput.required = true;
        } else {
            otherTagContainer.style.display = 'none';
            otherTagInput.required = false;
            otherTagInput.value = '';
        }
    });

    editModal.addEventListener('show.bs.modal', function (event) {
        const button = event.relatedTarget;
        const activityId = button.getAttribute('data-activity-id');
        const activityName = button.getAttribute('data-activity-name');
        const points = button.getAttribute('data-points');
        const maxPoints = button.getAttribute('data-max-points');
        const period = button.getAttribute('data-period');
        const tag = button.getAttribute('data-tag');
        const githubLink = button.getAttribute('data-github-link');
        const status = button.getAttribute('data-status');

        const activityIdInput = editModal.querySelector('#editActivityId');
        const activityNameP = editModal.querySelector('#editActivityName');
        const activityNameHiddenInput = editModal.querySelector('#editActivityNameInput');
        const pointsInput = editModal.querySelector('#editPoints');
        const periodSelect = editModal.querySelector('#editPeriod');
        const tagSelectModal = editModal.querySelector('#editTag');
        const githubLinkInput = editModal.querySelector('#editGithubLink');
        const maxPointsInput = editModal.querySelector('#editMaxPoints');
        const statusSelect = editModal.querySelector('#editStatus');

        // Populate modal fields
        activityIdInput.value = activityId;
        activityNameP.textContent = activityName;
        activityNameHiddenInput.value = activityName;
        pointsInput.value = points;

        // Set period dropdown
        Array.from(periodSelect.options).forEach((opt, index) => {
            if (opt.text.toUpperCase() === period.toUpperCase()) periodSelect.selectedIndex = index;
        });

        statusSelect.value = status;

        if (status === "Missing") {
            githubLinkContainer.style.display = 'block';
            periodContainer.style.display = 'block';
            tagContainer.style.display = 'block';
            maxPointsContainer.style.display = 'block';
            statusContainer.style.display = 'block';

            githubLinkInput.value = '';
            pointsInput.value = '';
            maxPointsInput.value = maxPoints;
            statusSelect.value = "Added";

            const tagOptions = ['Assignment', 'Hands-on'];
            if (tag && tagOptions.includes(tag)) {
                tagSelectModal.value = tag;
                otherTagContainer.style.display = 'none';
                otherTagInput.required = false;
            } else {
                tagSelectModal.value = 'Other';
                otherTagContainer.style.display = 'block';
                otherTagInput.required = true;
                otherTagInput.value = tag || '';
            }

        } else {
            githubLinkContainer.style.display = 'block';
            periodContainer.style.display = 'none';
            tagContainer.style.display = 'none';
            maxPointsContainer.style.display = 'block';
            statusContainer.style.display = 'none';

            maxPointsInput.readOnly = true;
            githubLinkInput.value = githubLink;
            maxPointsInput.value = maxPoints;

            githubLinkInput.required = false;
            tagSelectModal.required = false;
            periodSelect.required = false;
            maxPointsInput.required = false;
            statusSelect.required = false;

            const tagOptions = ['Assignment', 'Hands-on'];
            if (tag && tagOptions.includes(tag)) {
                tagSelectModal.value = tag;
                otherTagContainer.style.display = 'none';
                otherTagInput.required = false;
            } else {
                tagSelectModal.value = 'Other';
                otherTagContainer.style.display = 'none';
                otherTagInput.required = true;
                otherTagInput.value = tag || '';
            }
        }
    });
}

// Bulk Add Form AJAX Handler
function initBulkAddForm() {
    const bulkAddForm = document.getElementById('bulkAddForm');
    if (!bulkAddForm) return;

    bulkAddForm.addEventListener('submit', async function (event) {
        event.preventDefault();

        const studentId = this.querySelector('input[name="studentId"]').value;
        const gradingPeriodSelect = this.querySelector('select[name="gradingPeriod"]');
        const gradingPeriod = gradingPeriodSelect.value;

        if (!gradingPeriod) {
            showToast("Please select a grading period for bulk add.", "danger");
            return;
        }

        const formData = new FormData();
        formData.append('studentId', studentId);
        formData.append('gradingPeriod', gradingPeriod);

        try {
            const response = await fetch(this.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'RequestVerificationToken': document.querySelector('input[name="__RequestVerificationToken"]').value
                }
            });

            const result = await response.json();
            showToast(result.message, result.type);

            if (result.success && result.addedCount > 0) {
                setTimeout(() => {
                    window.location.href = `@Url.Action("StudentProfile", "Home", new { id = Model.StudentId })?period=${gradingPeriod}`;
                }, 1500);
            }

        } catch (error) {
            console.error('Error during bulk add:', error);
            showToast('An unexpected error occurred during bulk add.', 'danger');
        }
    });
}

// Init all on DOMContentLoaded
document.addEventListener('DOMContentLoaded', function () {
    initEditActivityModal();
    initBulkAddForm();

    // TempData Toasts
    const toastMessage = "@TempData["ToastMessage"]";
    const toastType = "@TempData["ToastType"]";
    if (toastMessage && toastMessage !== "") {
        showToast(toastMessage, toastType);
    }
});
