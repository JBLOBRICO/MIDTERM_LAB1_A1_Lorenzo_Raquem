document.addEventListener('DOMContentLoaded', function () {
    // Collapse icon rotation
    var collapseToggles = document.querySelectorAll('.card-header button[data-bs-toggle="collapse"]');
    collapseToggles.forEach(function (toggle) {
        var collapseElement = document.querySelector(toggle.getAttribute('data-bs-target'));
        var icon = toggle.querySelector('.collapse-icon');

        if (collapseElement.classList.contains('show')) {
            icon.classList.add('fa-rotate-180');
        }

        collapseElement.addEventListener('show.bs.collapse', function () {
            icon.classList.add('fa-rotate-180');
        });

        collapseElement.addEventListener('hide.bs.collapse', function () {
            icon.classList.remove('fa-rotate-180');
        });
    });

    // Reset button logic
    var resetButton = document.getElementById('resetFilterButton');
    if (resetButton) {
        resetButton.addEventListener('click', function () {
            var filterForm = document.getElementById('filterForm');
            if (filterForm) {
                filterForm.reset();       // Clear all inputs
                filterForm.submit();      // Re-submit form to refresh view
            }
        });
    }
});
