export function isValidPhone(phone) {
  const cleaned = phone.replace(/[^0-9]/g, "");
  return cleaned.length >= 9;
}

export function isStrongPassword(password) {
  return password.length >= 8;
}
