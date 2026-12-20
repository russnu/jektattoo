const site = process.argv[2] ?? "http://localhost:3000";
const url = new URL("/api/inquiry", site);

console.log("Sending to:", url.href);

const form = new FormData();

form.set("submissionId", crypto.randomUUID());
form.set("name", "John Doe");
form.set("email", "john.doe@example.com");
form.set("phone", "123-456-7890");
form.set("instagram", "@johndoe");
form.set(
  "idea",
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
);
form.set("placement", "Arm");
form.set("size", "Medium");
form.set("style", "Traditional");
form.set("budget", "$200-$300");
form.set("dates", "June 1 - June 15");
form.set("adult", true);
form.set("consent", true);

try {
  const response = await fetch(url, {
    method: "POST",
    body: form,
  });

  const result = await response.json();
  if (response.ok) {
    console.log("Inquiry submitted successfully:", result);
  } else {
    console.error("STATUS: ", response.status, response.statusText);
    console.error("Failed to submit inquiry:", result);
  }
} catch (error) {
  console.error("An error occurred while submitting the inquiry:", error);
}
