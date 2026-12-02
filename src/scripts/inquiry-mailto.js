export const buildInquiryMailto = (answers, recipient = 'saviytech@gmail.com') => {
  const subjectText = answers
    .map(([label, answer]) => `${label}: ${answer.replace(/\s+/g, ' ')}`)
    .join(' | ');
  const bodyText = [
    'Hello SaViy Tech,',
    '',
    'Here are my project details:',
    '',
    ...answers.map(([label, answer]) => `${label}:\n${answer}`),
    '',
    'Thank you,',
    answers.find(([label]) => label === 'Name')?.[1] ?? '',
  ].join('\n');

  return `mailto:${recipient}?subject=${encodeURIComponent(`Project inquiry — ${subjectText}`)}&body=${encodeURIComponent(bodyText)}`;
};
