function calculateAge() {
    const input = document.getElementById("birthdate").value;
  
    if (!input) {
      document.getElementById("result").textContent = "Please select your birthdate.";
      return;
    }
  
    const birthDate = new Date(input);
    const today = new Date();
  
    if (birthDate > today) {
      document.getElementById("result").textContent = "Birthdate cannot be in the future.";
      return;
    }
  
    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();
  
    if (days < 0) {
      months--;
      // Get days in previous month
      const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
      days += prevMonth.getDate();
    }
  
    if (months < 0) {
      months += 12;
      years--;
    }
  
    let ageString = "";
    if (years > 0) ageString += years + (years === 1 ? " year " : " years ");
    if (months > 0) ageString += months + (months === 1 ? " month " : " months ");
    if (days > 0) ageString += days + (days === 1 ? " day" : " days");
  
    if (ageString === "") ageString = "0 days";
  
    document.getElementById("result").textContent = `You are ${ageString} old.`;
  }
  