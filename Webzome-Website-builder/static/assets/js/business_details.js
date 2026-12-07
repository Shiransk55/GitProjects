// Pure UI/UX Demo version of business_details.js
document.addEventListener('DOMContentLoaded', function () {
  const businessDetailsForm = document.getElementById('businessDetailsForm');
  const messageContainer = document.getElementById('businessDetailsMessage');

  function showMessage(message, type) {
    messageContainer.innerHTML = `<div class="message ${type}">${message}</div>`;
    setTimeout(() => {
      messageContainer.innerHTML = '';
    }, 5000);
  }

  if (!businessDetailsForm) return;

  businessDetailsForm.addEventListener('submit', function (event) {
    event.preventDefault();
    messageContainer.innerHTML = '';

    const businessName = document.getElementById('businessName').value.trim();
    const taxType = document.getElementById('taxType').value.trim();
    const taxNumber = document.getElementById('taxNumber').value.trim();
    const address = document.getElementById('address').value.trim();
    const city = document.getElementById('city').value.trim();
    const state = document.getElementById('state').value.trim();
    const country = document.getElementById('country').value.trim();
    const zip = document.getElementById('zip').value.trim();

    if (!businessName || !taxType || !taxNumber || !address || !city || !state || !country || !zip) {
      showMessage('All fields are required.', 'error');
      return;
    }

    if (window.WebzomeDemo) {
      const appState = WebzomeDemo.loadState();
      appState.businessDetails = {
        business_name: businessName,
        business_tax_type: taxType,
        business_tax_number: taxNumber,
        business_address: address,
        business_city: city,
        business_state: state,
        business_country: country,
        business_zip: zip
      };
      WebzomeDemo.saveState(appState);
    }

    showMessage('Business details saved successfully! Redirecting to dashboard...', 'success');
    setTimeout(() => {
      window.location.href = 'dashboard.html';
    }, 1200);
  });
});
