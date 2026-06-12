function getZodiacSign(dob) {
  if (!dob) {
    return '';
  }

  const date = new Date(dob);

  if (Number.isNaN(date.getTime())) {
    return '';
  }

  const month = date.getMonth() + 1;
  const day = date.getDate();
  const isBetween = (startMonth, startDay, endMonth, endDay) => {
    return (month === startMonth && day >= startDay) || (month === endMonth && day <= endDay);
  };

  if (isBetween(3, 21, 4, 19)) return 'Aries';
  if (isBetween(4, 20, 5, 20)) return 'Taurus';
  if (isBetween(5, 21, 6, 20)) return 'Gemini';
  if (isBetween(6, 21, 7, 22)) return 'Cancer';
  if (isBetween(7, 23, 8, 22)) return 'Leo';
  if (isBetween(8, 23, 9, 22)) return 'Virgo';
  if (isBetween(9, 23, 10, 22)) return 'Libra';
  if (isBetween(10, 23, 11, 21)) return 'Scorpio';
  if (isBetween(11, 22, 12, 21)) return 'Sagittarius';
  if (isBetween(12, 22, 1, 19)) return 'Capricorn';
  if (isBetween(1, 20, 2, 18)) return 'Aquarius';
  return 'Pisces';
}

module.exports = getZodiacSign;