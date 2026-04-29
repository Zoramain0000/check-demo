document.getElementById('phoneForm').addEventListener('submit', function(event) {
 event.preventDefault();

 const phoneNumber = document.getElementById('phoneNumber').value;
 const resultDiv = document.getElementById('result');

 // Clear previous results
 resultDiv.innerHTML = '';

 // Call the API to check the phone number
 fetch(`/api/checkPhoneNumber?phoneNumber=${phoneNumber}`)
 .then(response => response.json())
 .then(data => {
 if (data.success) {
 resultDiv.innerHTML = `
 <p>Phone Number: ${data.phoneNumber}</p>
 <p>Status: ${data.status}</p>
 <p>Messages: ${data.messages.join(', ')}</p>
 `;
 } else {
 resultDiv.innerHTML = `<p>Error: ${data.message}</p>`;
 }
 })
 .catch(error => {
 resultDiv.innerHTML = `<p>Error: ${error.message}</p>`;
 });
});
