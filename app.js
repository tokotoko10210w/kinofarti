const form = document.getElementById("registrationForm");
const button = document.getElementById("submitButton");
const message = document.getElementById("formMessage");
const competitionError = document.getElementById("competitionError");

function showMessage(text, type) {
  message.textContent = text;
  message.className = "form-message " + type;
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  message.className = "form-message";
  competitionError.textContent = "";

  const selectedCompetitions = [...form.querySelectorAll('input[name="competitions"]:checked')].map(x => x.value);
  if (!selectedCompetitions.length) {
    competitionError.textContent = "გთხოვ, მონიშნე მინიმუმ ერთი პასუხი.";
    return;
  }

  if (!window.supabase || !window.SUPABASE_URL || !window.SUPABASE_ANON_KEY ||
      window.SUPABASE_URL.includes("YOUR-PROJECT") || window.SUPABASE_ANON_KEY.includes("YOUR_")) {
    showMessage("საიტი ჯერ არ არის დაკავშირებული Supabase-თან. შეავსე supabase-config.js ფაილში შენი Project URL და anon key.", "error");
    return;
  }

  const data = new FormData(form);
  const payload = {
    first_name: data.get("first_name").trim(),
    last_name: data.get("last_name").trim(),
    class_name: data.get("class_name").trim(),
    phone: data.get("phone").trim(),
    attendance: data.get("attendance"),
    outfit: data.get("outfit"),
    competitions: selectedCompetitions,
    expectations: data.get("expectations").trim()
  };

  button.disabled = true;
  button.querySelector("span:first-child").textContent = "იგზავნება...";
  try {
    const client = window.supabase.createClient(window.SUPABASE_URL, window.SUPABASE_ANON_KEY);
    const { error } = await client.from("party_registrations").insert([payload]);
    if (error) throw error;
    form.reset();
    showMessage("რეგისტრაცია წარმატებით გაიგზავნა! მადლობა მონაწილეობისთვის 🎄", "success");
  } catch (error) {
    console.error(error);
    showMessage("გაგზავნა ვერ მოხერხდა. გადაამოწმე Supabase-ის პარამეტრები და მონაცემთა ბაზის SQL კონფიგურაცია.", "error");
  } finally {
    button.disabled = false;
    button.querySelector("span:first-child").textContent = "რეგისტრაციის გაგზავნა";
  }
});
