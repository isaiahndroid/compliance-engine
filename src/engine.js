function generateEvidence(ruleCode) {
  const random = Math.floor(Math.random() * 10000);
  return `GRS-${random}-${ruleCode}`;
}

function evaluateRules(input) {
  const { region, age, dataType } = input;

  if (region === "EU" && age < 18) {
    return {
      Action: "BLOCK_SALE",
      Reason: "Blocked under GDPR: Minor in EU",
      Evidence_ID: generateEvidence("GDPR")
    };
  }

  if (region === "US" && age < 13) {
    return {
      Action: "CONSENT_REQUIRED",
      Reason: "Consent required under COPPA",
      Evidence_ID: generateEvidence("COPPA")
    };
  }

  if (region === "US-OR" && dataType === "PRECISE_GPS") {
    return {
      Action: "BLOCK_SALE",
      Reason: "Blocked under Oregon precise GPS rule",
      Evidence_ID: generateEvidence("OREGON")
    };
  }

  return {
    Action: "ALLOW",
    Reason: "No rules matched",
    Evidence_ID: null
  };
}

module.exports = { evaluateRules };