
<script>
// Test Case 1: Deleting an existing property
let preferences1 = {
  darkMode: true,
  emailNotifications: true,
  locale: "en-US"
};

console.log("Before deletion (Test 1):", preferences1);

// Delete 'emailNotifications'
delete preferences1.emailNotifications;

console.log("After deletion (Test 1):", preferences1);
// Expected: { darkMode: true, locale: "en-US" }

// -------------------------------------------

// Test Case 2: Deleting a non-existent property
let preferences2 = {
  darkMode: false,
  locale: "en-US"
};

console.log("Before deletion (Test 2):", preferences2);

// Attempt to delete 'smsNotifications' (not present)
delete preferences2.smsNotifications;

console.log("After deletion (Test 2):", preferences2);
// Expected: { darkMode: false, locale: "en-US" }

</script>
