// Single source for the Google review figures shown on the site and in llms.txt.
// A weekly scheduled task refreshes `count` and `rating` from the Google Business Profile and pushes this file.
export const GOOGLE_REVIEWS = { rating: "4.9", count: 164, checked: "2026-11-23" };

// Verbatim Google reviews (wording and spelling unchanged). No review schema on purpose.
export const REVIEWS = [
  { name: "Aman Mishra", photo: "aman-mishra.jpg", text: "We are very much satisfied with there services. Specially, Anish has always been on his toes to help us whenever needed, he personally tracks all the progress and provides on time updates and solutions. A big shoot out to his team. Great work! Highly recommended to people new in business and startups." },
  { name: "Vaibhav Gupta", photo: "vaibhav-gupta.jpg", text: "I have met with several firms, but this firm outperforms each one of them by miles!! Crazy team, superb follow up and assistance. Would recommend it to all. Thanks Anish ji & team" },
  { name: "Ajay Choudhary", photo: "ajay-choudhary.jpg", text: "The practice has been long established and well organized and each member of staff is very helpful. Mr. Anish, the founder of is very friendly, warm & highly experienced individual and offers useful guidance and advices me. highly recommend Accounting practice, ITR, GST, company's Audit, financial advisory services." },
  { name: "Sagar Gidwani", photo: "sagar-gidwani.jpg", text: "Thank you so much Mr. Jhunjhunwala for making every process smooth and getting our documents ready within few days and the way you explain the things in easy language is impressive. So highly recommended to everyone and All the best to Anish ji and his team" },
  { name: "Wheelectric Hybrid EV Kits", photo: "wheelectric.jpg", text: "Valuable service and management." },
  { name: "SUNNY Choudhary", when: "2026", text: "\"Extremely fast and reliable service! I received my GST number faster than expected. Their experts answered all queries clearly. I would recommend them if you want a hassle-free GST registration.\"" },
  { name: "SURAJ KUMAR", when: "2026", text: "I recently contacted this firm, and I was impressed by their quick and professional service. They collected all the required information and delivered the computation the very next day. The entire process was smooth and hassle-free. I am very satisfied with their service and would highly recommend them to anyone looking for fast and reliable support." },
  { name: "Sandeep Sharma", when: "2026", text: "Its a great experience wid income N filing. Anish dada is so cooperative nd his team working fabulous. If any one ask! I wll refer you guys.. Thankyou so muchh.." },
];
