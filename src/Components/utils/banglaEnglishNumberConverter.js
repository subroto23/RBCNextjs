export function convertNumber(banglaOrEnglishNumber) {
  // Check if the input string contains Bangla numbers
  const hasBanglaNumbers = /[০-৯]/.test(banglaOrEnglishNumber);

  // Define mappings for Bangla to English numbers
  const banglaToEnglishMap = {
    "০": "0",
    "১": "1",
    "২": "2",
    "৩": "3",
    "৪": "4",
    "৫": "5",
    "৬": "6",
    "৭": "7",
    "৮": "8",
    "৯": "9",
  };

  // If the input string contains Bangla numbers, convert them to English
  if (hasBanglaNumbers) {
    return banglaOrEnglishNumber.replace(/[০-৯]/g, (match) => {
      return banglaToEnglishMap[match];
    });
  } else {
    return banglaOrEnglishNumber; // Return the input string unchanged
  }
}
