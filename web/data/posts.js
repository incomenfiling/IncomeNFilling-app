// Blog posts. Add a new object at the TOP of the array to publish. The blog index and sitemap switch on automatically
// once at least one post exists. `body` is an ordered list of blocks:
//   { h2: "Heading" } | { p: "Paragraph" } | { ul: ["item", "item"] } | { faq: [{ q, a }] }
//   { takeaways: ["4-5 short facts"] }  (put first)  |  { table: { caption, head: [..], rows: [[..],[..]] } }
//   { sources: [{ name: "Income Tax Department", url: "https://..." }] }  (put before the FAQ; official sites only)
//   Optional per post: tag (short label on the cover) and image (cover file made by scripts/make-blog-covers.py).
// Keep facts general (no fixed prices/deadlines that change by year) and add `updated` when revising.
export const POSTS = [
{
  "slug": "e-way-bill-for-sales-return",
  "image": "/images/blog/e-way-bill-for-sales-return.webp",
  "tag": "GST · E-way bill",
  "title": "E-Way Bill for a Sales Return: Which Document to Select When Goods Come Back",
  "metaTitle": "E-Way Bill for Sales Return: Which Document to Select",
  "description": "No credit note option on the e-way bill portal? For a sales return, select Delivery Challan. Who makes it, portal choices, Tally steps and an example.",
  "date": "2027-01-02",
  "updated": "2027-01-02",
  "service": "gst-return-filing",
  "body": [
    {
      "takeaways": [
        "For a sales return, select Delivery Challan as the document type. On the official e-way bill list, the sub type Sales Return is matched only with Delivery Challan, so the credit note does not appear there.",
        "If you are the seller getting goods back, choose Inward, then Sales Return, then Delivery Challan.",
        "If you are the buyer sending goods back, the list allows Outward, then Others, then Delivery Challan. Make one e-way bill for the trip, not two.",
        "Check the limit on the value including GST. The central limit is ₹50,000, and states can set their own limit for goods moving inside the state.",
        "The credit note is still needed. It corrects the sale in your books and GST return, while the challan travels with the goods."
      ]
    },
    {
      "p": "The goods are on their way back. You open the e-way bill portal, pick Sales Return, and look for your credit note. It isn't there. The portal shows Delivery Challan and nothing else, and many people stop at this point because they think they have chosen something wrong. They haven't. This is the question that comes up again and again on tax forums, and the answers given there often contradict each other, so we went to the official list."
    },
    {
      "h2": "Which document type do I select for a sales return?"
    },
    {
      "p": "Delivery Challan. The e-way bill system's own table of supply types and document types has one line for a sales return: Inward, Sales Return, Delivery Challan, from the other party to yourself. A common belief is that the credit note must be entered because it is the GST document for a return. The credit note does matter, but for a different job. It reduces the value of the sale in your books and your [GST return](/services/gst-return-filing). The e-way bill is about a vehicle carrying goods, and goods that move for a reason other than a supply travel on a delivery challan."
    },
    {
      "p": "So keep both papers. Put the original invoice number on the challan as a reference, and later put the same invoice number on the credit note. Then the sale, the return and the credit note can be matched in one look."
    },
    {
      "h2": "Portal choices for the seller and the buyer"
    },
    {
      "table": {
        "caption": "What to select when goods come back (from the e-way bill system's supply type and document type table, and the CBIC e-way bill FAQ)",
        "head": [
          "Who makes the e-way bill",
          "Transaction type",
          "Sub type",
          "Document type"
        ],
        "rows": [
          [
            "Seller, getting own goods back",
            "Inward",
            "Sales Return",
            "Delivery Challan"
          ],
          [
            "Registered buyer, sending goods back",
            "Outward",
            "Others (write: goods returned to supplier)",
            "Delivery Challan"
          ],
          [
            "Transporter, with the help of the seller or the buyer, when delivery is refused",
            "Inward, when it is made for the seller",
            "Sales Return, as the CBIC FAQ says",
            "Delivery Challan"
          ],
          [
            "Buyer without a GSTIN, seller makes it",
            "Inward (enter URP for the buyer)",
            "Sales Return",
            "Delivery Challan"
          ]
        ]
      }
    },
    {
      "p": "There is no option called Purchase Return. A buyer who searches for it will not find it, which is why the second line of the table uses Others."
    },
    {
      "h2": "Who should make the e-way bill, the seller or the buyer?"
    },
    {
      "p": "Whoever is causing the goods to move, and only one of you. Rule 138 of the CGST Rules, 2017 puts the duty on the registered person who causes the movement, whether it is a supply or not. In practice, if the buyer packs the goods and books the vehicle, the buyer makes it. If you send your own vehicle or transporter to collect them, you make it. The CBIC FAQ says the consignor, the consignee or the transporter can generate an e-way bill, so agree on one person before the vehicle is loaded."
    },
    {
      "p": "The challan comes from the party sending the goods. Under Rule 55 it is the consigner who issues it, with its own serial number and date. So when you make an Inward e-way bill as the seller, ask the buyer for the challan number and date and enter those."
    },
    {
      "h2": "Steps on the e-way bill portal when you are the seller"
    },
    {
      "ul": [
        "1. Get the buyer's delivery challan: number, date, items, quantity, HSN and value with GST.",
        "2. Log in and choose to generate a new e-way bill.",
        "3. Select Inward, then Sales Return. The document type is Delivery Challan.",
        "4. Enter the challan number and date, not your old sale invoice number.",
        "5. In the From part enter the buyer's GSTIN, or URP if the buyer is not registered. The To part is your own GSTIN.",
        "6. Enter only the goods that are coming back, not the whole of the old invoice.",
        "7. Add the transporter or vehicle details, generate it, and send the number to the driver before the vehicle leaves."
      ]
    },
    {
      "h2": "Doing it from TallyPrime"
    },
    {
      "p": "In TallyPrime the return is recorded as a Credit Note voucher, and Tally's help page says an e-way bill for an inward supply can be made from it. Use this route only if the voucher is entered before the goods move, and check that the document number and date sent are those of the delivery challan. If you issue the credit note after the goods arrive, make the e-way bill directly on the portal. Three more points trip people up."
    },
    {
      "ul": [
        "It does not happen by itself. Tally makes the e-way bill on saving only for sales invoices and delivery notes. For a credit note, use Exchange, then Send for e-Way Bill.",
        "The Ship To details are not carried over for credit notes. Enter them by hand.",
        "If Tally shows an error that the document type does not match the sub type, open the voucher, set Provide GST/e-Way Bill details to Yes, press F12, turn on Show Sub Type and Show Document Type, and select Sales Return and Delivery Challan."
      ]
    },
    {
      "p": "If your Tally entries and your GST return rarely agree after returns, the problem usually sits in these credit notes. Our team can keep the [monthly accounts in Tally](/services/monthly-bookkeeping) and file from the same books."
    },
    {
      "h2": "Example: a ₹45,000 return that still needs an e-way bill"
    },
    {
      "p": "This is an example with assumed figures. A Kolkata trader sold goods to a registered shop in Malda. The shop sends back part of them. The goods coming back are worth ₹45,000 before tax, and GST is assumed at 18%."
    },
    {
      "ul": [
        "Value before GST: ₹45,000",
        "GST at 18%: ₹8,100",
        "Consignment value: ₹53,100 (our own arithmetic)"
      ]
    },
    {
      "p": "₹45,000 looks safe. It isn't. The consignment value includes the tax, so the figure to test is ₹53,100, and that is above ₹50,000. West Bengal asks for an e-way bill above ₹50,000 for goods moving inside the state from 1 June 2026, so this return needs one. The shop issues a delivery challan. The trader makes the e-way bill as Inward, Sales Return, Delivery Challan. If the distance is 330 km, it is valid for 2 days, because you get one day for the first 200 km and one more day for each further 200 km or part of it. When the goods arrive and are counted, the trader issues the credit note."
    },
    {
      "h2": "Mistakes that cause trouble, and what to do instead"
    },
    {
      "ul": [
        "Using the old sale invoice for the return trip. The From and To on that invoice are the wrong way round, and since 1 January 2025 the system refuses a document dated more than 180 days earlier. Use a new delivery challan and mention the invoice number on it.",
        "Choosing another sub type only to get a credit note option. The official table names four documents (tax invoice, bill of supply, delivery challan and bill of entry) and a credit note isn't one of them. Select Sales Return and use the challan.",
        "Both sides making an e-way bill for the same trip. Decide who makes it before loading.",
        "Testing the limit on the value before GST. Add the tax first.",
        "Trying to correct a wrong e-way bill. Only the vehicle details can be changed. Cancel it within 24 hours of making it, if the goods have not moved as the bill shows and no officer has checked it on the way, and make a new one."
      ]
    },
    {
      "h2": "If goods are coming back this week"
    },
    {
      "ul": [
        "Agree with the other side who will make the e-way bill.",
        "Get the delivery challan ready, with the original invoice number on it.",
        "Issue the credit note once the goods are checked. Our post on [whether a credit note needs an e-way bill or an e-invoice](/blog/credit-note-debit-note-e-invoice-e-way-bill) covers the last date and the IRN.",
        "Match the return in your next GSTR-1 and GSTR-3B. The full list of our GST work is on the [GST compliance page](/services/gst-compliance)."
      ]
    },
    {
      "p": "Our fee for monthly GST return filing: From ₹1,200 + 18% GST a month, when you send a ready Excel. See the [GSTR-1 and GSTR-3B filing prices](/pricing/gst/gst-return-filing-gstr-1-and-3b)."
    },
    {
      "sources": [
        {
          "name": "E-way bill system: supply type and document type table",
          "url": "https://docs.ewaybillgst.gov.in/apidocs/sub-docType-mapping.html"
        },
        {
          "name": "CBIC FAQs on the e-way bill",
          "url": "https://cbic-gst.gov.in/pdf/18062019-FAQs-EwayBill-Faq.pdf"
        },
        {
          "name": "Rule 55 of the CGST Rules, 2017 (delivery challan), CBIC tax information",
          "url": "https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule55_v1.00.html"
        },
        {
          "name": "GSTN advisory of 17 December 2024 on e-way bill updates (180-day limit)",
          "url": "https://www.mahagst.gov.in/public/uploads/gstnadvisory/1760530021_309.Advisory%20on%20Updates%20to%20E-Way%20Bill%20and%20E-Invoice%20Systems.pdf"
        },
        {
          "name": "TallyPrime help: e-way bill questions",
          "url": "https://help.tallysolutions.com/faq-e-way-bill-tally/"
        }
      ]
    },
    {
      "faq": [
        {
          "q": "Can I use the original invoice for a sales return e-way bill?",
          "a": "No, use a delivery challan. The official table matches Sales Return with Delivery Challan only. Write the original invoice number on the challan, so the return can be traced to the sale."
        },
        {
          "q": "Which number do I enter as the document number?",
          "a": "The number and date of the delivery challan that travels with the goods. The party sending the goods issues it. Your credit note number goes in your books and GST return, not here."
        },
        {
          "q": "The buyer refused the delivery. How do the goods come back?",
          "a": "With a new e-way bill. The CBIC FAQ says the transporter can get one more e-way bill generated with the help of the supplier or the recipient, showing it as Sales Return."
        },
        {
          "q": "My buyer has no GST number. Who makes the e-way bill?",
          "a": "You can, as the registered seller receiving the goods. Select Inward and Sales Return, and enter URP in place of the buyer's GSTIN."
        },
        {
          "q": "Is an e-way bill needed if the return is below ₹50,000?",
          "a": "Usually not, but test the value with GST added. States can set a different limit for goods moving inside the state, so check the state where the goods start. An e-way bill can still be made below the limit if you want one."
        }
      ]
    }
  ]
},
{
  "slug": "form-44-foreign-tax-credit-rsu-holders",
  "image": "/images/blog/form-44-foreign-tax-credit-rsu-holders.webp",
  "tag": "Income tax · Foreign tax credit",
  "title": "RSU Holders: Form 67 Is Now Form 44 for Foreign Tax Credit",
  "metaTitle": "Form 44 Replaces Form 67: Foreign Tax Credit for RSU Holders",
  "description": "From tax year 2026-27, credit for tax paid abroad is claimed in Form 44, not Form 67. Who needs an accountant's verification, the due date and the steps.",
  "date": "2026-12-23",
  "updated": "2027-01-02",
  "service": "foreign-income-rsu-filing",
  "body": [
    {
      "takeaways": [
        "From tax year 2026-27, a resident who wants credit in India for tax paid abroad files Form 44, not Form 67. Form 44 came in with the Income-tax Rules, 2026, notified on 20 March 2026 and in force from 1 April 2026.",
        "If the foreign tax you paid for the tax year is ₹1 lakh or more, an accountant has to verify the form. Below that, an individual verifies it personally.",
        "Form 44 is due within twelve months from the end of the tax year, provided the return was filed in time. For tax year 2026-27 that date is 31 March 2028.",
        "The credit is the lower of the foreign tax and the Indian tax on the same income, worked out separately for each country and each source of income.",
        "Holding shares of a foreign company rules out ITR-1 and ITR-4, and the shares are reported for the calendar year, not the financial year."
      ]
    },
    {
      "p": "If you hold RSU or ESPP shares of a foreign parent company, it is easy to believe the tax taken abroad from their dividends is simply lost. It is just as easy to assume it adjusts itself once the dividend is shown in the Indian return. Neither is right. The credit is claimed with a separate statement, and from tax year 2026-27 that statement is Form 44."
    },
    {
      "p": "Applies to: resident taxpayers anywhere in India who have income that was also taxed in another country. Authority: the Central Board of Direct Taxes. This is a central rule, so it is the same in every state."
    },
    {
      "h2": "What changed on 1 April 2026"
    },
    {
      "p": "The form number changed, and rule 76 says when an accountant must verify it. As notified on 20 March 2026 in Notification No. 22/2026 (G.S.R. 198(E)), the Income-tax Rules, 2026 came into force on 1 April 2026. Under rule 76 of those rules, the statement of foreign income and foreign tax credit is Form 44. The department's own guidance note now refers to Form 67 as the earlier form."
    },
    {
      "p": "The idea behind the form is unchanged. You report the income earned abroad, the tax paid on it there, and the credit you are claiming against Indian tax. Check the accountant's verification limit, covered below. If you want the whole return handled, with the foreign schedules and the credit statement together, see our [foreign income, RSU and ESOP return](/services/foreign-income-rsu-filing) page."
    },
    {
      "h2": "Form 67 or Form 44: which year uses which?"
    },
    {
      "p": "For AY 2026-27, which is the financial year 2025-26, the 1961 Act applies, so Form 67 follows; for tax year 2026-27, use Form 44. Form 44 is for income of tax year 2026-27 onward, which for most salaried people is the return due on 31 July 2027, unless the date is extended. The return for the financial year 2025-26 is still governed by the Income-tax Act, 1961, as the department's transition FAQ confirms for returns of that year, including a revised one. It follows that the credit statement for that year stays with the old rules and Form 67. We have not found an official line that says this in so many words, so we check the portal before filing a credit statement for the older year."
    },
    {
      "p": "Why does this matter now? Because a revised return for 2025-26 can still be in progress while the new rules are already in force. Two years, two forms."
    },
    {
      "h2": "When an accountant must verify Form 44"
    },
    {
      "p": "For tax year 2026-27, rule 76(16), as notified on 20 March 2026, sets two cases. Where the taxpayer is a company, the form is always verified by an accountant. For everyone else, including a salaried individual, it must be verified by an accountant when the foreign tax paid for the tax year equals or exceeds ₹1 lakh. The test is the tax paid abroad, not the credit you finally get."
    },
    {
      "p": "One foreign tax an RSU holder can meet is the tax held back abroad on dividends. Under Article 10 of the India-US tax treaty, US tax on a dividend paid to an Indian resident individual is limited to 25% of the gross dividend. At that rate, US tax reaches ₹1 lakh in a year when the dividends reach ₹4 lakh. A holding that pays less than ₹4 lakh of dividends in the year stays under the line at that rate. A larger holding, or tax paid abroad on other income as well, can cross it."
    },
    {
      "table": {
        "caption": "Illustration only: dividends from US shares, taxed in the US at the 25% treaty rate. Surcharge and cess are ignored.",
        "head": [
          "Dividends in the tax year",
          "US tax paid",
          "Who verifies Form 44"
        ],
        "rows": [
          [
            "₹40,000",
            "₹10,000",
            "You, personally"
          ],
          [
            "₹2,00,000",
            "₹50,000",
            "You, personally"
          ],
          [
            "₹4,00,000",
            "₹1,00,000",
            "An accountant"
          ],
          [
            "₹6,00,000",
            "₹1,50,000",
            "An accountant"
          ]
        ]
      }
    },
    {
      "h2": "How the credit is worked out"
    },
    {
      "p": "You don't get back whatever was deducted abroad. For tax year 2026-27, rule 76(7) allows, for each source of income from each country, the lower of two figures: the Indian tax payable on that income, and the foreign tax paid on it. Take the first row of the table. If the Indian tax on that ₹40,000 dividend comes to ₹12,000 at your slab, leaving surcharge and cess aside, the credit is ₹10,000 and you pay the remaining ₹2,000 in India. If the Indian tax were only ₹8,000, the credit would stop at ₹8,000 and the other ₹2,000 of US tax would not be adjusted here."
    },
    {
      "p": "Foreign tax is converted into rupees at the telegraphic transfer buying rate on the last day of the month before the month in which the tax was paid or deducted. So a dividend taxed in the US in August is converted at the rate on 31 July, and each dividend date gets its own rate. Keep the broker's dividend statements. They show the dates."
    },
    {
      "h2": "What is the last date for Form 44?"
    },
    {
      "p": "Rule 76(12) gives twelve months from the end of the tax year, so for tax year 2026-27, which ends on 31 March 2027, the form can be filed up to 31 March 2028, provided the return itself was filed within the time the Act allows. For an updated return, the form is due by the date that return is filed. In practice it's simpler to file Form 44 along with the return, because the credit is claimed in the return and the two should carry the same figures."
    },
    {
      "p": "One more form exists for a narrow case. Where foreign tax was in dispute and no credit was claimed for it, Form 45 tells the department once the dispute is settled, within six months from the end of the month of settlement."
    },
    {
      "h2": "The return that goes with it"
    },
    {
      "p": "The income tax portal's guide, as available in December 2026, says a person with any foreign asset or foreign income should not file in ITR-1 or ITR-4, so an employee who would otherwise use the simple salaried form moves to a longer one. The foreign shares are then listed in the foreign asset schedule for the calendar year, even if none were sold, along with the dividend income and the tax relief claimed. If a letter does arrive about foreign assets or income, our guide on [what to do first when an income tax notice arrives](/blog/income-tax-notice-received-what-to-do-first) covers the first steps. If a foreign asset was left out of an earlier return, read about [FAST-DS foreign asset disclosure](/services/fast-ds-foreign-asset-disclosure)."
    },
    {
      "h2": "Three things to do by 31 July 2027"
    },
    {
      "ul": [
        "Download the dividend and tax statements from your share plan broker for January to December 2026, and for January to March 2027 as they become available. They give the dividend dates and the tax held back abroad.",
        "Add up the foreign tax for April 2026 to March 2027. If it is close to ₹1 lakh, plan for the accountant's verification early.",
        "File the return by 31 July 2027, unless the date is extended, with Form 44 alongside it."
      ]
    },
    {
      "p": "We prepare the return and Form 44 together, arrange the accountant's verification where rule 76(16) asks for it, and a second person checks the figures before anything is filed. The plans are on the [foreign income, RSU and ESOP return](/services/foreign-income-rsu-filing) page, the fees on the [income tax price page](/pricing/income-tax), and the rest of our income tax work is listed under [income tax services](/services/income-tax)."
    },
    {
      "sources": [
        {
          "name": "Income Tax Department: Income-tax Rules, 2026 (Notification No. 22/2026, G.S.R. 198(E), 20 March 2026)",
          "url": "https://www.incometaxindia.gov.in/documents/81799/11848482/En-Notified-IT-Rules-2026-20-03-2026.pdf"
        },
        {
          "name": "Income Tax Department: FAQs on Form 44 and Form 45",
          "url": "https://www.incometaxindia.gov.in/documents/d/guest/form-44-45-faqs"
        },
        {
          "name": "Income Tax Department: guidance note on Form 44",
          "url": "https://www.incometaxindia.gov.in/documents/d/guest/fn-44"
        },
        {
          "name": "Income Tax Department: India-USA tax treaty, Article 10 (dividends)",
          "url": "https://incometaxindia.gov.in/w/usa-comprehensive-agreements-1"
        },
        {
          "name": "Income tax e-filing portal: step by step guide to Schedule FA and Schedule FSI",
          "url": "https://www.incometax.gov.in/iec/foportal/sites/default/files/2026-03/Step%20by%20Step%20Guide%20FA%20FSI.pdf"
        }
      ]
    },
    {
      "faq": [
        {
          "q": "Is Form 67 replaced by Form 44?",
          "a": "Yes, from tax year 2026-27. Form 44 is the foreign tax credit statement under rule 76 of the Income-tax Rules, 2026, in force from 1 April 2026. For AY 2026-27, which is the financial year 2025-26, the Income-tax Act, 1961 still applies, so Form 67 follows. That is our reading of the department's transition FAQ, so check the portal before you file for that year."
        },
        {
          "q": "Is an accountant's certificate required for Form 44?",
          "a": "Only in two cases: where the taxpayer is a company, or where the foreign tax paid for the tax year is ₹1 lakh or more. Below ₹1 lakh an individual verifies the form personally."
        },
        {
          "q": "How do I claim credit for US tax withheld on dividends?",
          "a": "Show the dividend as income in your Indian return, report the US tax in Form 44, and claim the credit in the return. The credit is the lower of the US tax and the Indian tax on that dividend."
        },
        {
          "q": "Which exchange rate is used for foreign tax credit?",
          "a": "The telegraphic transfer buying rate on the last day of the month before the month in which the foreign tax was paid or deducted, under rule 76(7)."
        },
        {
          "q": "Which ITR form applies to RSU holders?",
          "a": "Not ITR-1 or ITR-4. The income tax portal's guide says a person with any foreign asset or foreign income should not use those two forms, and shares of a foreign company are a foreign asset."
        },
        {
          "q": "My RSUs vested but no tax was paid abroad. Do I need Form 44?",
          "a": "Form 44 is the statement for claiming credit, so where no foreign tax was paid there is nothing to claim in it. The shares still have to be reported in the foreign asset schedule of your return."
        }
      ]
    }
  ]
},
{
  "slug": "credit-note-debit-note-e-invoice-e-way-bill",
  "tag": "GST · Credit notes",
  "image": "/images/blog/credit-note-debit-note-e-invoice-e-way-bill.webp",
  "title": "Credit Note or Debit Note Against a Sale: Do You Need an E-Invoice and an E-Way Bill?",
  "metaTitle": "Credit Note E-Way Bill: Mandatory or Not? GST Rules",
  "description": "A price-only credit or debit note needs no e-way bill. Goods coming back above the value limit do. See when the note also needs an e-invoice (IRN).",
  "date": "2026-12-13",
  "updated": "2027-01-02",
  "service": "gst-return-filing",
  "body": [
    {
      "takeaways": [
        "If your business must issue e-invoices, its GST credit and debit notes to registered buyers, SEZ units and for exports need an IRN too. Notes to consumers (B2C) do not.",
        "An e-way bill follows the movement of goods. A note that only changes a price, a discount or a tax amount has no goods to move.",
        "When goods physically come back on a sales return, the return trip is a movement of goods and is looked at on its own.",
        "A credit note against a sale must be declared by the earlier of 30 November after the financial year, or the date of the annual return.",
        "From 1 November 2026, section 34 also covers credit notes for certain discounts given after the sale."
      ]
    },
    {
      "p": "Plenty of business owners believe that a credit or debit note is just an adjustment, so it needs neither an e-invoice nor an e-way bill. Half of that is right and half is not. The two documents work on different triggers, and mixing them up is how a note ends up missing from the portal."
    },
    {
      "h2": "Does a credit or debit note need an e-invoice (IRN)?"
    },
    {
      "p": "Yes, if your business is one that must issue e-invoices and the note is for a registered buyer (B2B), an SEZ unit or an export. Most people assume a note is exempt because it isn't a sale. The rule works the other way: a notified business has to report these credit and debit notes to the Invoice Registration Portal, the same as its sale invoices. Rule 48(5) of the CGST Rules says a document issued by such a business outside the e-invoice method is not treated as an invoice, and the GST e-invoice FAQs apply the same idea to credit and debit notes."
    },
    {
      "p": "E-invoicing applies to registered businesses whose aggregate turnover in any financial year since 2017-18 has crossed ₹5 crore. Below that, you don't generate an IRN, and a normal credit note on your own letterhead or billing software is still the right document."
    },
    {
      "p": "Some notes stay outside e-invoicing even for such a business: notes to consumers (B2C), notes on nil-rated or wholly exempt supplies, and financial or commercial credit notes that do not adjust GST. Banks, insurers, NBFCs, goods transport agencies and passenger transport suppliers are outside it altogether. If you would rather hand this over, see our [GST return filing](/services/gst-return-filing) service."
    },
    {
      "p": "There is also a clock. For businesses with aggregate turnover of ₹10 crore and above, invoices and notes have to be reported to the portal within 30 days of the document date, from 1 April 2025. A note raised in March and reported in May is simply too late for that business."
    },
    {
      "h2": "Is an e-way bill mandatory for a credit note or debit note?"
    },
    {
      "p": "Usually no, because an e-way bill is a movement document. It is needed when goods travel above the value limit, not when a price changes. A credit note for a rate difference, a volume discount or a tax correction has no vehicle and no consignment, so there's nothing to attach an e-way bill to."
    },
    {
      "p": "The picture changes the moment goods physically come back. Whoever sends the goods back is moving them, and the CBIC e-way bill FAQ, dealing with goods the buyer refuses, says a fresh e-way bill can be generated, showing the supply as a sales return with the relevant documents. The credit note is not what travels with the goods. It is issued separately for the books."
    },
    {
      "p": "Short version: the credit note settles the money, the movement document and e-way bill cover the goods. For what to select on the portal, see [e-way bill for a sales return](/blog/e-way-bill-for-sales-return)."
    },
    {
      "h2": "Which situation needs what"
    },
    {
      "table": {
        "caption": "Credit or debit note against a sale to a registered buyer: what is normally needed (as understood from Rule 48(5) of the CGST Rules and the CBIC e-way bill FAQ; check your own facts)",
        "head": [
          "Situation",
          "E-invoice taxpayer: IRN for the note",
          "E-way bill"
        ],
        "rows": [
          [
            "Price or rate difference, no goods return",
            "Yes",
            "No goods move, so no"
          ],
          [
            "Discount or incentive given after the sale",
            "Yes if the note adjusts GST, no for a commercial note without GST",
            "No goods move, so no"
          ],
          [
            "Goods returned by the buyer",
            "Yes, for the credit note",
            "Yes, for the return trip if the value is above the limit"
          ],
          [
            "Debit note for extra charges on an earlier sale",
            "Yes",
            "No goods move, so no"
          ],
          [
            "Business below the e-invoice limit",
            "No IRN",
            "Only if goods move above the limit"
          ]
        ]
      }
    },
    {
      "h2": "West Bengal: the ₹50,000 rule for goods moving inside the state"
    },
    {
      "p": "For a Kolkata business, the sales-return case matters more since 1 June 2026. West Bengal now requires an e-way bill for goods moving inside the state when the consignment value is above ₹50,000, as set out in Trade Circular 01/2026 and Notification 02/2026 dated 22 May 2026. So a return from a buyer in Howrah or Siliguri can need one even though it never leaves West Bengal. Below ₹50,000 inside the state, the state rule doesn't ask for it."
    },
    {
      "p": "Other states have their own limits for movement within the state. Check the rule for the state where the goods start before you decide."
    },
    {
      "h2": "How late can you issue a credit note?"
    },
    {
      "p": "Section 34(2) of the CGST Act says a credit note against a sale has to be declared in the return for the month in which it is issued, and not later than the earlier of two dates: 30 November following the end of the financial year of the sale, or the date you file the annual return for that year. For sales made in FY 2025-26, the 30 November 2026 limit has already passed, so a credit note issued now for those sales cannot be used to reduce your output tax under section 34(2)."
    },
    {
      "p": "One change is worth knowing. Notification 03/2026-Central Tax dated 26 October 2026 brought sections 153 to 155 of the Finance Act 2026 into force from 1 November 2026. Among other things, this adds credit notes for discounts of the kind described in section 15(3)(b) to section 34(1). That adds a reason for issuing a note. It does not change the 30 November limit. We have not covered the conditions for the discount itself here, so read the notification text before relying on it."
    },
    {
      "h2": "Mistakes we check for before a note goes out"
    },
    {
      "ul": [
        "An IRN missing on a B2B, SEZ or export credit note of a business that must e-invoice.",
        "A note reported to the portal after the 30-day window for businesses at ₹10 crore and above.",
        "No e-way bill for a sales return that moves above the limit, because the team assumed a credit note covers it.",
        "A credit note issued after the section 34(2) cut-off and still deducted from tax.",
        "Sending returned goods with only a credit note and no movement document."
      ]
    },
    {
      "h2": "Before you issue the next note"
    },
    {
      "ul": [
        "Ask first: is my business an e-invoice taxpayer, and is this a GST note to a registered buyer, an SEZ unit or for an export? If yes to both, get the IRN before the note leaves.",
        "Ask second: are goods physically coming back? If yes, check the e-way bill for that movement.",
        "Check the date against the 30 November rule and your annual return date."
      ]
    },
    {
      "p": "If you'd rather not track these triggers every month, we prepare your notes and returns, and a second person checks them before filing. See our [GST return filing](/services/gst-return-filing) service, or read how the [GSTR-9 and GSTR-9C for FY 2025-26](/blog/gstr-9-9c-fy-2025-26-due-date-31-december-2026) annual return picks up credit notes that were never reported. Everything else we handle for GST, from registration to notices, is listed under [GST services](/services/gst-compliance)."
    },
    {
      "h2": "How we checked this"
    },
    {
      "p": "The e-invoice points come from Rule 48 of the CGST Rules, the GST e-invoice FAQs and GSTN's e-invoice pamphlet. The e-way bill points come from the CBIC e-way bill FAQ and West Bengal Trade Circular 01/2026. The time limit comes from section 34 of the CGST Act, and the 1 November 2026 change from Notification 03/2026-Central Tax. This is general information, not advice on your own facts. Check the portal or ask us before you act."
    },
    {
      "sources": [
        {
          "name": "Section 34 of the CGST Act, 2017 (credit notes), CBIC tax information",
          "url": "https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section34_v1.00.html"
        },
        {
          "name": "CBIC FAQs on the e-way bill",
          "url": "https://cbic-gst.gov.in/pdf/18062019-FAQs-EwayBill-Faq.pdf"
        },
        {
          "name": "GST e-invoice system FAQs, West Bengal Commercial Taxes copy",
          "url": "https://comtax.wb.gov.in/GST/e-invoicing/GST e-invoice System - FAQs - Version 1.3 Dt. 11-11-2020.pdf"
        },
        {
          "name": "GSTN e-invoice pamphlet: what is covered and what is not, West Bengal Commercial Taxes copy",
          "url": "https://comtax.wb.gov.in/GST/GST_Forms/e_invoice_pamphlet_English.pdf"
        },
        {
          "name": "CBIC GST notifications and circulars",
          "url": "https://cbic-gst.gov.in/"
        }
      ]
    },
    {
      "faq": [
        {
          "q": "Does a debit note need an IRN as well?",
          "a": "Yes, if your business must issue e-invoices and the note is for a registered buyer, an SEZ unit or an export. Notes to consumers (B2C) are not reported."
        },
        {
          "q": "Is an e-way bill mandatory for a credit note?",
          "a": "No, not for the note itself. A credit note that only changes the price, discount or tax moves no goods, so it needs no e-way bill. If the buyer sends goods back, that return trip needs an e-way bill when the value is above the limit for the state."
        },
        {
          "q": "What is the time limit for a credit note e-invoice?",
          "a": "A business with aggregate turnover of ₹10 crore or more must report the credit note to the Invoice Registration Portal within 30 days of its date. This has applied from 1 April 2025. The 30 November limit for reducing your output tax is a separate rule."
        },
        {
          "q": "Is an e-way bill needed for a price-difference credit note?",
          "a": "Normally no. An e-way bill is tied to the movement of goods, and a price change moves nothing."
        },
        {
          "q": "My buyer sent goods back. What do I need?",
          "a": "The returned goods need their own movement document and, above the limit, an e-way bill. The credit note is issued separately."
        },
        {
          "q": "Is the e-way bill limit different in West Bengal?",
          "a": "For movement inside West Bengal, an e-way bill is needed above ₹50,000 from 1 June 2026."
        },
        {
          "q": "What is the last date to issue a credit note for FY 2025-26 sales?",
          "a": "The earlier of 30 November 2026 and the date you file the annual return for FY 2025-26. 30 November 2026 has already passed."
        }
      ]
    }
  ]
},
{
  "slug": "gstr-9-9c-fy-2025-26-due-date-31-december-2026",
  "tag": "GST · Annual return",
  "image": "/images/blog/gstr-9-9c-fy-2025-26-due-date-31-december-2026.webp",
  "title": "GSTR-9 and GSTR-9C for FY 2025-26: Due Date Passed, Late Fee and Who Must File",
  "metaTitle": "GSTR-9 FY 2025-26: Due Date Passed, Late Fee, Who Files",
  "description": "GSTR-9 for FY 2025-26 was due 31 December 2026. Not filed yet? See the daily late fee, who must file, when GSTR-9C applies, and five mistakes to avoid.",
  "date": "2026-12-13",
  "updated": "2027-01-01",
  "service": "gst-return-filing",
  "body": [
    {
      "takeaways": [
        "GSTR-9 and GSTR-9C for FY 2025-26 were due by 31 December 2026. That date has passed, so a return filed now is a late return.",
        "GSTR-9 is not compulsory if your aggregate turnover for the year is ₹2 crore or less.",
        "GSTR-9C, the self-certified reconciliation statement, applies above ₹5 crore.",
        "The late fee starts at ₹50 a day and runs until both forms are filed.",
        "GSTR-9 can't be revised once filed, so the checking has to happen before you submit."
      ]
    },
    {
      "p": "The annual return is where a whole year of monthly filings gets added up and compared with your books. Most of the work is not typing figures into the portal. It's finding out why three sets of numbers don't agree. We prepare it along with your [GST return filing](/services/gst-return-filing), or on its own."
    },
    {
      "h2": "Who has to file GSTR-9 for FY 2025-26?"
    },
    {
      "p": "Every regular GST taxpayer with aggregate turnover above ₹2 crore in FY 2025-26 must file GSTR-9. At ₹2 crore or below it is optional, under Notification 15/2025-Central Tax, which applies from FY 2024-25 onwards."
    },
    {
      "p": "Aggregate turnover is counted for the whole PAN, across every GST registration you hold in India. The return itself is filed separately for each registration. So a business with ₹1.5 crore in West Bengal and ₹1 crore in Gujarat is above the limit and files two returns."
    },
    {
      "p": "Composition dealers, casual taxable persons, non-resident taxable persons and input service distributors don't file GSTR-9."
    },
    {
      "table": {
        "caption": "GSTR-9 and GSTR-9C by aggregate turnover, FY 2025-26 (Notification 15/2025-Central Tax; Rule 80 of the CGST Rules)",
        "head": [
          "Aggregate turnover",
          "GSTR-9",
          "GSTR-9C"
        ],
        "rows": [
          [
            "Up to ₹2 crore",
            "Optional",
            "Not required"
          ],
          [
            "Above ₹2 crore and up to ₹5 crore",
            "Required",
            "Not required"
          ],
          [
            "Above ₹5 crore",
            "Required",
            "Required, self-certified"
          ]
        ]
      }
    },
    {
      "h2": "Below ₹2 crore: file it or skip it?"
    },
    {
      "p": "Our advice is to file only where it is needed. That means a year with mismatches you want to settle on record, a bank loan where the lender asks for it, or a notice risk you already know about. If the monthly returns and the books agree, skipping it is fine. The law allows that."
    },
    {
      "h2": "What is the late fee?"
    },
    {
      "p": "The late fee depends on turnover and is charged for each day of delay, up to a cap. The figures below are central and state tax together."
    },
    {
      "table": {
        "caption": "Late fee for GSTR-9 (Notification 07/2023-Central Tax and Section 47(2) of the CGST Act)",
        "head": [
          "Aggregate turnover",
          "Late fee per day",
          "Cap"
        ],
        "rows": [
          [
            "Up to ₹5 crore",
            "₹50",
            "0.04% of turnover in the State"
          ],
          [
            "Above ₹5 crore and up to ₹20 crore",
            "₹100",
            "0.04% of turnover in the State"
          ],
          [
            "Above ₹20 crore",
            "₹200",
            "0.50% of turnover in the State"
          ]
        ]
      }
    },
    {
      "p": "An illustration, using our own arithmetic: turnover of ₹3 crore in the State, return filed 40 days late. The fee is 40 days at ₹50, which is ₹2,000. The cap would be ₹12,000, so ₹2,000 applies."
    },
    {
      "p": "Where GSTR-9C also applies, there is one late fee for the pair, not two. It keeps running until the later of the two forms is filed, as CBIC clarified in Circular 246/03/2025-GST. Filing GSTR-9 on time and GSTR-9C three weeks later still means three weeks of late fee. We found no waiver or extension notified for FY 2025-26 as on 1 January 2027."
    },
    {
      "h2": "Five common GSTR-9 mistakes"
    },
    {
      "p": "These are the errors that most often lead to extra tax or a notice once the annual return is filed. Check each one before you submit."
    },
    {
      "ul": [
        "Input credit not matched with GSTR-2B. The credit claimed in GSTR-3B is higher or lower than what suppliers reported, and nobody checked month by month.",
        "Last year's corrections entered in the wrong table. Amendments made after March belong in their own tables. Put elsewhere, they distort the year's figures.",
        "Trying to claim missed credit through GSTR-9. It can't be done. The annual return reports credit. It doesn't allow a new claim.",
        "Books that don't agree with the returns. Sales in the accounts and sales in GSTR-1 and GSTR-3B are three different numbers, and the difference has no explanation.",
        "Reverse charge credit higher than the reverse charge tax paid. Credit on reverse charge is allowed only after that tax has been paid in cash, so the tax paid and the credit taken should line up in the return."
      ]
    },
    {
      "h2": "Why extra tax turns up at this stage"
    },
    {
      "p": "When we prepare an annual return, extra tax usually comes from one of four places: sales that were missed in GSTR-3B, too much credit claimed, reverse charge that was never paid, and credit notes that were never reported. Any shortfall found now is paid through Form DRC-03, together with any interest due. Because GSTR-9 can't be revised, it is far cheaper to find these before filing than after."
    },
    {
      "h2": "If GSTR-3B is still pending for some months"
    },
    {
      "p": "File every pending GSTR-3B first. The annual return will not open on the portal until all GSTR-1 (or IFF) and GSTR-3B for the year are filed. The due date of 31 December 2026 has passed, so the annual return will now be late. File it as soon as the pending months are done, and pay the fee. A late return is better than an annual return built on incomplete months. If months are already overdue, see how we handle [late GST return filing](/services/late-gst-return-filing)."
    },
    {
      "h2": "What to do this week"
    },
    {
      "ul": [
        "Check that all twelve months of GSTR-1 and GSTR-3B are filed.",
        "Match credit claimed against GSTR-2B for the full year.",
        "Compare sales in your books with GSTR-1 and GSTR-3B, and write down every difference.",
        "Read the instructions on the portal for which tables are optional this year before you start.",
        "We found no extension notified as on 1 January 2027. Check the portal before relying on any later date."
      ]
    },
    {
      "p": "If you'd like us to prepare it, our [GST annual return fee](/pricing/gst) is from ₹2,500 + 18% GST, and it is lower where we already handle your [GST return filing](/services/gst-return-filing) each month. One person prepares the return and a second person checks it before it is filed. Credit notes issued during the year feed into this return, so check [whether your credit and debit notes needed an e-invoice](/blog/credit-note-debit-note-e-invoice-e-way-bill). All our GST work is listed under [GST services](/services/gst-compliance)."
    },
    {
      "h2": "How we checked this"
    },
    {
      "p": "The due date and the ₹5 crore limit come from Rule 80 of the CGST Rules. The ₹2 crore exemption comes from Notification 15/2025-Central Tax. The late fee comes from Notification 07/2023-Central Tax and Circular 246/03/2025-GST. Points about revision, missed credit and pending returns come from the GST portal's own GSTR-9 questions and answers. We left out which tables are optional this year, because the instructions on the portal are the place to read that."
    },
    {
      "sources": [
        {
          "name": "GST Council newsletter, September 2025: Notification 15/2025-Central Tax (exemption up to ₹2 crore)",
          "url": "https://gstcouncil.gov.in/sites/default/files/2025-10/september_newsletter.pdf"
        },
        {
          "name": "CBIC Circular 246/03/2025-GST, 30 January 2025 (late fee where GSTR-9C is delayed)",
          "url": "https://cbic-gst.gov.in/pdf/cir-cgst-246-03-2025.pdf"
        },
        {
          "name": "Notification 07/2023-Central Tax, 31 March 2023 (late fee by turnover)",
          "url": "https://gstcouncil.gov.in/sites/default/files/2024-05/07_eng.pdf"
        },
        {
          "name": "Rule 80 of the CGST Rules, as substituted by Notification 30/2021-Central Tax",
          "url": "https://gstcouncil.gov.in/sites/default/files/2024-05/notfctn-30-central-tax-english-2021.pdf"
        },
        {
          "name": "GST portal: GSTR-9 questions and answers",
          "url": "https://tutorial.gst.gov.in/userguide/returns/FAQs_gstr9.htm"
        }
      ]
    },
    {
      "faq": [
        {
          "q": "Is GSTR-9 compulsory for turnover below ₹2 crore?",
          "a": "No. For FY 2025-26 it is optional where aggregate turnover is ₹2 crore or less."
        },
        {
          "q": "Do I need a professional to certify GSTR-9C?",
          "a": "No. GSTR-9C is self-certified by the taxpayer."
        },
        {
          "q": "Can I revise GSTR-9 after filing?",
          "a": "No. The portal does not allow a revised GSTR-9, so check the figures before you submit."
        },
        {
          "q": "Can I claim input credit I missed during the year?",
          "a": "No. Missed credit can't be claimed through the annual return."
        },
        {
          "q": "I have two GST registrations. Is the ₹2 crore limit for each one?",
          "a": "No. Turnover of all registrations under the same PAN is added together, and each registration then files its own return."
        },
        {
          "q": "What if I file GSTR-9 on time but GSTR-9C late?",
          "a": "The late fee runs until the later of the two is filed. There is one fee for both forms, not a separate fee for each."
        }
      ]
    }
  ]
},
{
  slug: "freelancer-in-kolkata-which-taxes-apply-2026-27",
  tag: "Income tax · Freelancers",
  service: "advance-tax",
  image: "/images/blog/freelancer-in-kolkata-which-taxes-apply-2026-27.webp",
  title: "Freelancer in Kolkata: Which Taxes Apply in 2026-27?",
  metaTitle: "Freelancer Tax in Kolkata 2026-27 | Income N Filing",
  description: "Freelancing from Kolkata? See which taxes apply: income tax, advance tax, GST at ₹20 lakh, TDS, professional tax and the new export form.",
  date: "2026-11-23",
  updated: "2027-01-02",
  body: [
    { takeaways: [
      "There is no separate freelancer tax. Your fees are taxed as business or professional income, and the rules depend on the work you do.",
      "Some professions can declare 50% of receipts as income and skip books, up to ₹50 lakh of receipts (₹75 lakh if cash receipts are 5% or less). The list is closed, and many creative freelancers are not on it.",
      "On that 50% route, advance tax is one payment by 15 March. Everyone else pays in four instalments: 15 June, 15 September, 15 December and 15 March.",
      "GST registration is compulsory only above ₹20 lakh of total turnover in a year, and export receipts count towards that total.",
      "From 1 October 2026, anyone exporting services must declare the exports to their bank on the new Export Declaration Form. The old SOFTEX form is gone."
    ] },
    { p: "Many Kolkata freelancers ask one question first: do I even have to pay tax separately? You do, but it is a short list. This guide goes through each tax, what triggers it, and what to do about it for the 2026-27 financial year." },
    { p: "Law references here use the Income-tax Act, 2025, which applies from 1 April 2026. Most pages you will find online still quote the old section numbers." },
    { h2: "Which taxes can apply to a freelancer?" },
    { p: "Income tax always applies. Advance tax, TDS, GST, the export declaration and professional tax apply only in certain situations, listed below." },
    { table: { caption: "Taxes and filings a freelancer may face", head: ["Tax or filing", "Applies when", "What you do"], rows: [
      ["Income tax", "Always, on net income above the exemption limit", "File ITR-3 or ITR-4 after the year ends"],
      ["Advance tax", "Tax after TDS is ₹10,000 or more for the year", "Pay in instalments, or once by 15 March on the 50% route"],
      ["TDS deducted by clients", "A company or firm pays you professional fees above ₹50,000 in a year", "Check it shows in Form 26AS and AIS, and claim the credit"],
      ["GST", "Total turnover above ₹20 lakh in a year", "Register, charge 18%, file returns"],
      ["Export declaration", "You bill clients outside India (from 1 October 2026)", "Declare to your bank, monthly"],
      ["Professional tax (West Bengal)", "Depends on your work", "See our professional tax guide"]
    ] } },
    { h2: "Can I use the 50% scheme as a freelancer?" },
    { p: "Only if your profession is on the specified list. Under Section 62(4) of the Income-tax Act, 2025, that list is legal, medical, engineering, architectural, accountancy, technical consultancy, interior decoration, information technology and company secretary, plus any profession the Board notifies. Presumptive income is 50% of gross receipts, for receipts up to ₹50 lakh, or ₹75 lakh where cash receipts are 5% or less. Section 58 of the 2025 Act replaces the old Section 44ADA." },
    { p: "An illustration, using our own arithmetic: a software developer in Kolkata bills ₹18,00,000 in a year, all through the bank. Presumptive income is ₹9,00,000. No books of account are needed, and tax is then worked out on that figure at the applicable slab." },
    { p: "If you declare less than 50% and your income is above the basic exemption limit, books and a tax audit come into play. If your work is not on the list, for example some writers, designers and content creators, the 50% relief may not apply to you. The tax department has not settled this for content creation, so check before you choose a route." },
    { h2: "When do I pay advance tax?" },
    { p: "On the 50% route, you pay the whole advance tax once, by 15 March. Under the normal books route you pay in four instalments. We can work out each [advance tax instalment](/services/advance-tax) from your invoices. Every income tax service we offer is listed under [income tax services](/services/income-tax)." },
    { table: { caption: "Advance tax due dates for a freelancer", head: ["Route", "Due dates"], rows: [
      ["50% presumptive route", "100% by 15 March (payment made by 31 March is also treated as advance tax)"],
      ["Normal books route", "15% by 15 June, 45% by 15 September, 75% by 15 December, 100% by 15 March"]
    ] } },
    { p: "If you are on the normal route, the next instalment is 15 March 2027, by when the full year's advance tax should be paid. Missing an instalment leads to interest. Salaried people with freelance income often forget this and pay only when they file." },
    { h2: "Do I need GST registration?" },
    { p: "Not unless your total turnover for the year crosses ₹20 lakh. Notification 10/2017-Integrated Tax exempts service providers below that limit, even when they work for clients in other states. The total counts all clients together and includes export receipts. West Bengal uses the ₹20 lakh limit." },
    { p: "Above ₹20 lakh, you register, charge 18% GST to Indian clients and file returns. Services to clients outside India are exports and zero-rated, and you usually file a Letter of Undertaking (LUT) to export without paying IGST. Some freelancers below the limit register on their own to claim input tax credit. That is a choice, not a rule." },
    { h2: "What about TDS deducted by my clients?" },
    { p: "Companies and firms usually deduct 10% on professional fees (2% on some technical services) once payments to you cross ₹50,000 in the year. Under the 2025 Act this sits in Section 393 instead of the old Section 194J. Individual clients often do not deduct. Our [TDS rate chart for FY 2026-27](/tools/tds-rate-chart) lists every rate and limit." },
    { p: "Check Form 26AS and AIS every quarter. If a client deducted tax but it does not show there, the credit is at risk when you file." },
    { h2: "New from 1 October 2026: the export declaration" },
    { p: "RBI's new export rules require service exporters to furnish an Export Declaration Form to their bank. One monthly declaration can cover all invoices raised in that month. SOFTEX for software exports is replaced by the same form. Ask your bank how it wants this submitted, since practice differs between banks." },
    { h2: "Professional tax in West Bengal" },
    { p: "From 1 April 2027, some independent digital professions, such as software, data science and UI/UX, appear in the flat ₹2,500-a-year list, and other individuals in a profession move to income bands. Read the exact entry for your work in our [West Bengal professional tax guide](/blog/west-bengal-professional-tax-new-slabs-october-2026)." },
    { h2: "Mistakes worth avoiding" },
    { ul: [
      "Treating freelancer as a tax category and picking ITR-4 without checking whether your work is on the list.",
      "Counting only Indian clients when checking the ₹20 lakh GST limit.",
      "Ignoring advance tax because TDS is already cut.",
      "Not matching Form 26AS and AIS with your invoices before filing.",
      "Receiving foreign payments without a record of the invoice, the purpose and the bank declaration."
    ] },
    { h2: "Documents to keep ready" },
    { ul: [
      "PAN and Aadhaar.",
      "Invoices and bank statements.",
      "Form 26AS and AIS.",
      "Foreign remittance advice, such as a FIRC or bank credit advice.",
      "Expense bills, if you are on the books route.",
      "GST login, if you are registered."
    ] },
    { h2: "How we help at Income N Filing" },
    { p: "We check which route fits your work, estimate advance tax, [file ITR-3 or ITR-4](/services/itr-filing), and [register you for GST](/services/gst-registration) when you cross the limit. One person prepares the work and another checks it before submission. We confirm the scope and fee in writing first, and government charges are separate. Our office is at New Ballygunge Palace, Kolkata." },
    { h2: "How we checked this" },
    { p: "Specified professions come from Section 62(4) of the Income-tax Act, 2025. Advance tax dates come from Section 408 and the department's advance tax FAQ. TDS rates and limits come from Section 393 of the Income-tax Act, 2025, on the department's site. The GST threshold relies on Notification 10/2017-Integrated Tax. The export declaration comes from RBI's FEMA (Export and Import of Goods and Services) Regulations, 2026. We could not open the official Section 58 page on the department site on 21 November 2026, so the presumptive limits rest on the department's ITR-4 FAQ and published analysis. This is general information, so confirm on the portal before you act." },
    { sources: [
      { name: "Income-tax Act, 2025, Section 62(4): specified professions (text of the Act)", url: "https://future.indiankanoon.org/doc/153095482" },
      { name: "Income Tax Department: Section 393 of the Income-tax Act, 2025 (TDS)", url: "https://www.incometaxindia.gov.in/w/section-393-6" },
      { name: "Income Tax Department: FAQ on Advance Tax", url: "https://www.incometaxindia.gov.in/documents/d/guest/faq-on-advance-tax" },
      { name: "Income Tax Department: ITR-4 eligibility (AY 2026-27)", url: "https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/itr-4" },
      { name: "CBIC: Integrated Tax notifications (10/2017)", url: "https://cbic-gst.gov.in/hindi/integrated-tax.html" },
      { name: "RBI: Foreign Exchange Management (Export and Import of Goods and Services) Regulations, 2026", url: "https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13277" }
    ] },
    { faq: [
      { q: "Do I pay tax if my freelance income is below ₹20 lakh?", a: "Income tax depends on your net income and the exemption limit, not on ₹20 lakh. The ₹20 lakh figure is only the GST registration limit." },
      { q: "Is GST compulsory if I have foreign clients?", a: "Not by itself. Below ₹20 lakh of total turnover, registration is not compulsory, even for exports. Above it, you register and file an LUT." },
      { q: "Which ITR form does a freelancer file?", a: "ITR-4 if you are eligible for the presumptive route, otherwise ITR-3. The right form depends on your work and income, not on the word freelancer." },
      { q: "When is the return for FY 2026-27 due?", a: "For non-audit business or professional income, the date is 31 August 2027, as we read the Finance Act 2026. Confirm on the portal closer to the date." },
      { q: "Do I need to pay advance tax on the 50% route?", a: "Yes, if your tax after TDS is ₹10,000 or more, but in one payment by 15 March." },
      { q: "Can a salaried person with freelance income use the 50% scheme?", a: "The scheme applies to the professional income if the profession is on the list. Salary is taxed separately." }
    ] }
  ],
},
{
  slug: "west-bengal-professional-tax-new-slabs-october-2026",
  tag: "Professional tax · West Bengal",
  image: "/images/blog/west-bengal-professional-tax-new-slabs-october-2026.webp",
  title: "West Bengal Professional Tax: New Slabs From 1 October 2026",
  metaTitle: "West Bengal Professional Tax: New Slabs From October 2026",
  description: "From 1 October 2026 West Bengal exempts monthly salaries up to ₹20,000 from professional tax. New slabs beside the old ones, plus employer due dates.",
  service: "professional-tax",
  date: "2026-11-20",
  updated: "2027-01-02",
  body: [
    { takeaways: [
      "From 1 October 2026, employees earning up to ₹20,000 a month pay no professional tax in West Bengal. The old limit was ₹10,000.",
      "Above that, the monthly tax is ₹100, ₹140, ₹170 or ₹208, depending on the salary band. The most anyone pays on salary is ₹2,496 a year.",
      "From the financial year starting 1 April 2027, a flat ₹2,500 a year applies to a listed set of businesses and professions, including companies, directors and several consulting and digital professions. It does not apply before then.",
      "Self-employed people and traders move to income and turnover bands from the financial year starting 1 April 2027.",
      "Registered employers pay by the 21st of the following month. Late payment carries interest of 1% for each month or part of a month."
    ] },
    { p: "If you run payroll in Kolkata, every salary from October 2026 onwards falls under a new professional tax table. West Bengal replaced its schedule from 1 October 2026, the first full rewrite since 2014. Many pages that still rank on Google show the old ₹110 to ₹200 slabs, so check the date on whatever you are reading." },
    { p: "This guide covers what changed, who it affects, and what an employer should check. If you would rather hand it over, see our [professional tax registration and filing](/services/professional-tax) service." },
    { h2: "What are the new professional tax slabs for salaried employees?" },
    { p: "From 1 October 2026, an employee earning up to ₹20,000 a month pays no professional tax in West Bengal. Above that, the tax is ₹100, ₹140, ₹170 or ₹208 a month, depending on the band. Before this, the exemption stopped at ₹10,000." },
    { table: { caption: "Professional tax on monthly salary, West Bengal", head: ["Monthly salary", "Until September 2026", "From October 2026"], rows: [
      ["Up to ₹10,000", "Nil", "Nil"],
      ["₹10,001 to ₹15,000", "₹110", "Nil"],
      ["₹15,001 to ₹20,000", "₹130", "Nil"],
      ["₹20,001 to ₹25,000", "₹130", "₹100"],
      ["₹25,001 to ₹30,000", "₹150", "₹100"],
      ["₹30,001 to ₹40,000", "₹150", "₹140"],
      ["₹40,001 to ₹50,000", "₹200", "₹140"],
      ["₹50,001 to ₹1,00,000", "₹200", "₹170"],
      ["Above ₹1,00,000", "₹200", "₹208"]
    ] } },
    { p: "Two quick examples of the arithmetic. An employee on ₹45,000 a month paid ₹200 before and pays ₹140 now, ₹60 less each month. An employee on ₹1,50,000 pays ₹208 now, ₹8 more than before. These are our own calculations from the table above." },
    { p: "Salary for September 2026 and earlier months stays on the old table." },
    { h2: "Who pays a flat ₹2,500 a year from April 2027?" },
    { p: "From the financial year starting 1 April 2027, some categories pay ₹2,500 a year whatever their income or turnover. The notification says this part of the schedule takes effect from that date, not from 1 October 2026. The new schedule lists 25 of them, and the list now names several consulting and digital professions along with older entries such as companies and directors. From the schedule, as we read it:" },
    { ul: [
      "Companies registered under the Companies Act, and their directors (other than government nominees).",
      "Banks, factories, jute and rice mills, chit fund operators, licensed money lenders.",
      "Hospitals, nursing homes, diagnostic centres and IVF centres.",
      "Air-conditioned restaurants, hotels, gyms and beauty parlours.",
      "Management, financial, strategy, IT, marketing, sales and HR consultants.",
      "Independent professionals in areas like cloud computing, data science, cyber security, UI/UX design and product management.",
      "Online educators, EdTech founders and digital marketing agency owners.",
      "Production houses that make content for films, advertisements, OTT and television."
    ] },
    { p: "If a person falls under more than one entry, the higher rate applies. The entries are worded at length, so read the exact entry before you assume it does or does not cover you." },
    { h2: "What changes for self-employed people and traders?" },
    { p: "The income and turnover bands for self-employed professionals and traders start from the financial year beginning 1 April 2027, not from 1 October 2026. The flat ₹2,500 list starts on the same date, and anyone in it pays that amount instead of the band rate." },
    { table: { caption: "Individuals in a profession, by annual gross income", head: ["Annual gross income", "Tax per year"], rows: [
      ["Up to ₹2,50,000", "Nil"],
      ["₹2,50,001 to ₹5,00,000", "₹1,000"],
      ["₹5,00,001 to ₹10,00,000", "₹2,000"],
      ["Above ₹10,00,000", "₹2,500"]
    ] } },
    { table: { caption: "Traders and service providers, by annual gross turnover", head: ["Annual gross turnover", "Tax per year"], rows: [
      ["Up to ₹10,00,000", "Nil"],
      ["₹10,00,001 to ₹20,00,000", "₹1,000"],
      ["₹20,00,001 to ₹40,00,000", "₹1,500"],
      ["Above ₹40,00,000", "₹2,500"]
    ] } },
    { p: "The bands use the previous year's income or turnover from West Bengal. For a firm or company, all its branches in the state are added together, and each branch pays at the same rate." },
    { h2: "When is professional tax due, and what happens if you pay late?" },
    { p: "A registered employer pays the tax by the 21st of the month after the salary is paid, through the state's GRIPS payment system. Late payment attracts simple interest of 1% for each month or part of a month." },
    { table: { caption: "Who pays, and when", head: ["Who", "What to do", "When"], rows: [
      ["Registered employer", "Deduct from salary, pay through GRIPS", "By the 21st of the following month"],
      ["Registered employer", "File the annual return", "The department's FAQ says April, for the previous year. Check the portal for the current date."],
      ["Enrolled person (self-employed, company)", "Pay the year's tax", "On or before 31 July of that year (Section 8(2) of the Act)"],
      ["Anyone newly liable", "Apply for registration or enrolment", "Within 90 days of becoming liable (Section 5)"]
    ] } },
    { p: "So tax deducted from December 2026 salary is due on 21 January 2027, and from January's on 21 February 2027." },
    { p: "The Act also allows a penalty of up to 50% of the tax if you do not pay after a demand notice (Section 10), and a late fee for returns. The department's FAQ mentions ₹200 for the first month and ₹100 for each month after. Amounts can change, so confirm on the portal before you pay." },
    { h2: "What an employer should check" },
    { p: "Check that your payroll uses the new table, that nobody earning ₹20,000 or less is still being charged, and that your registration and enrolment are both in place." },
    { ul: [
      "Update the professional tax table in your payroll software. If it still shows the ₹110 to ₹200 slabs, deductions since October 2026 may be wrong.",
      "Look at every employee near a band edge, such as ₹20,000, ₹30,000 and ₹50,000. A rupee over a limit moves the whole amount.",
      "If any month from October 2026 was deducted on the old table, check on the portal how to correct it.",
      "An employer who is also liable as a person needs a Certificate of Enrolment before the system will issue the Certificate of Registration. A company with staff in Kolkata usually needs both.",
      "Keep every GRIPS challan with the month it belongs to."
    ] },
    { h2: "How we help at Income N Filing" },
    { p: "We check whether your business needs [registration, enrolment or both](/services/professional-tax), set up the payments, and flag where your payroll table is out of date. One person prepares the work and another checks it before submission. We confirm the scope and fee in writing first, and government charges are separate. Our office is at New Ballygunge Palace, Kolkata. Our fees are on the [professional tax price page](/pricing/professional-tax). If you work for yourself, our guide on [which taxes a freelancer in Kolkata pays](/blog/freelancer-in-kolkata-which-taxes-apply-2026-27) covers income tax and GST alongside it. Other state registrations are listed under [licences and registrations](/services/licenses-registrations)." },
    { h2: "How we checked this" },
    { p: "Rates come from the West Bengal notifications: the draft schedule (No. 1407-F.T., 18 August 2026) and the final one (No. 1607-F.T., 16 September 2026). On 16 December 2026 we checked the final Gazette copy: its note brings the salary slabs and Part B into force from 1 October 2026, and the professional and trader bands and the flat ₹2,500 list (Part C) from the financial year starting 1 April 2027. Due dates, interest and registration rules come from the Act and the department's FAQ. This is general information, so confirm the current position on the portal before you act." },
    { sources: [
      { name: "West Bengal State Tax on Professions, Trades, Callings and Employments Act, 1979 (Finance Department)", url: "https://finance.wb.gov.in/writereaddata/PT_Act.pdf" },
      { name: "Directorate of Commercial Taxes, Profession Tax FAQs", url: "https://egov.wbcomtax.gov.in/PT_Registration/uploads/FAQs-ptax.pdf" },
      { name: "Profession Tax Rules, Directorate of Commercial Taxes", url: "https://comtax.wb.gov.in/Act_Rule_Schedule_Form/PT_Rule.pdf" },
      { name: "Previous schedule, in force until 30 September 2026", url: "https://comtax.wb.gov.in/Ptax-Schedule-New_(w.e.f._1-4-2014).pdf" }
    ] },
    { faq: [
      { q: "Do I pay professional tax if my salary is ₹18,000 a month?", a: "No, not from October 2026. Salary up to ₹20,000 a month is exempt. Earlier months were taxed at ₹130 on this salary." },
      { q: "Is professional tax compulsory for freelancers in Kolkata?", a: "It depends on the work you do. From 1 April 2027, independent digital professionals, such as software, data science or UI/UX work, appear in the flat ₹2,500 list, and other individuals in a profession move to income bands. Read the exact entry for your work." },
      { q: "Can professional tax be more than ₹2,500 a year?", a: "No. The constitutional ceiling is ₹2,500 a year. The top salary slab of ₹208 a month comes to ₹2,496." },
      { q: "Does a company with no employees pay professional tax?", a: "From the financial year starting 1 April 2027, companies registered under the Companies Act appear in the flat ₹2,500 list, and the entry does not depend on income or turnover. Confirm enrolment and the payment date on the portal." },
      { q: "How long do I have to register after becoming liable?", a: "Ninety days from the date you become liable, under Section 5 of the Act. Missing it can lead to a penalty." },
      { q: "What about salary for September 2026 and earlier?", a: "Those months stay on the old slabs. Only salary from October 2026 onward uses the new table." }
    ] }
  ],
},
{
  slug: "gst-rule-14a-simplified-registration-explained",
  tag: "GST · Registration",
  image: "/images/blog/gst-rule-14a-simplified-registration-explained.webp",
  title: "GST Rule 14A: 3-Day Simplified Registration Explained",
    metaTitle: "Rule 14A Yes or No: What to Select in GST Registration",
  description: "Option for registration under Rule 14A: when to select Yes, when to select No, the ₹2.5 lakh monthly tax limit, Aadhaar authentication and two examples.",
  date: "2026-11-20",
  updated: "2026-12-28",
  service: "gst-registration",
  body: [
    { takeaways: [
      "On the Rule 14A question in the GST registration form, choose Yes only if your monthly output tax on supplies to registered persons is at or below ₹2.5 lakh and Aadhaar authentication can be completed. Otherwise choose No and use the normal registration route. Choose No also when a Rule 14A registration already exists in that State on the same PAN.",
      "Rule 14A is an optional, faster route to GST registration for small taxpayers. Registration is granted electronically within three working days of the ARN, subject to successful Aadhaar authentication.",
      "The test is tax, not turnover. Your monthly output tax on supplies to registered persons must not exceed ₹2.5 lakh, counting CGST, SGST or UTGST, IGST and compensation cess together.",
      "Aadhaar authentication is needed for the primary authorised signatory and at least one promoter or partner.",
      "One PAN can hold only one Rule 14A registration in a State or Union Territory.",
      "You can leave the scheme later, but only after filing the returns that are due and with no amendment, cancellation or Section 29 proceeding pending."
    ] },
    { p: "Small taxpayers can choose a simplified [GST registration](/services/gst-registration) route under Rule 14A of the CGST Rules, 2017. If you qualify, registration is granted electronically within three working days of the application reference number (ARN), after successful Aadhaar authentication. It is optional, and not every business should choose it. Returns, notices and refunds after registration are listed under [GST services](/services/gst-compliance)." },
    { h2: "Who can use Rule 14A?" },
    { p: "Any applicant whose monthly output tax on B2B supplies stays within ₹2.5 lakh and who can complete Aadhaar authentication. You choose it yourself, by answering Yes to the Rule 14A option in the registration application, Form GST REG-01." },
    { ul: [
      "Your monthly output tax liability on supplies to registered persons (B2B) must not exceed ₹2.5 lakh, counting CGST, SGST or UTGST, IGST and compensation cess together.",
      "You must complete Aadhaar authentication for the primary authorised signatory and at least one promoter or partner.",
      "You must not already hold a Rule 14A registration on the same PAN in that State or Union Territory.",
      "The scheme is optional. You can still apply through the regular route."
    ] },
    { h2: "Does the ₹2.5 lakh limit apply to turnover?" },
    { p: "No. The limit applies to your expected monthly output tax on B2B supplies, not to your total turnover. A business with large turnover but mostly sales to consumers can still be within the limit. Check your own numbers carefully before you choose this route." },
    { p: "An illustration, using our own arithmetic. A Kolkata trader sells goods taxed at 18%. If sales to GST-registered buyers are ₹12,00,000 in a month, the output tax on them is ₹2,16,000, which is inside the limit. At ₹15,00,000 of such sales the tax is ₹2,70,000, which is over it. Sales to unregistered customers don't enter this calculation at all, however large they are, which is why a busy retail shop can qualify while a much smaller wholesaler selling only to registered dealers may not." },
    { table: { caption: "Illustrative monthly B2B sales that reach ₹2.5 lakh of output tax (our arithmetic)", head: ["GST rate on your goods or services", "Monthly B2B sales at which tax reaches ₹2.5 lakh"], rows: [
      ["5%", "₹50,00,000"],
      ["18%", "about ₹13,88,900"]
    ] } },
    { h2: "When should you not opt for Rule 14A?" },
    { ul: [
      "If your monthly B2B output tax is likely to cross ₹2.5 lakh within the first few months.",
      "If your Aadhaar-linked mobile number is not active, because the three working days depend on successful Aadhaar authentication.",
      "If your PAN, Aadhaar or business details do not match. Fix the mismatch first.",
      "You cannot opt at all if you already hold a Rule 14A registration on the same PAN in the same State."
    ] },
    { p: "It is a judgement call. We ask new clients for a simple month-by-month sales estimate for the first year, split into registered and unregistered buyers, before we tick the option." },
    { h2: "Leaving the scheme when you grow" },
    { p: "You can withdraw from Rule 14A, but only if these conditions are met. You need to have filed returns for at least one tax period if you apply on or after 1 April 2026 (it was three months for applications before that date), along with every return due up to the date you apply. No application to amend or cancel the registration should be pending, and no cancellation proceeding under Section 29 should have started." },
    { p: "Plan it early. In our view, if your B2B sales are climbing towards the limit, it is safer to apply to withdraw before you cross it than after." },
    { h2: "What it is not" },
    { p: "Rule 14A is not the composition scheme and it does not lower your tax rate. It only changes how quickly and how simply the registration is granted." },
    { h2: "Should I select Yes or No on the Rule 14A screen?" },
    { p: "Select Yes only if your monthly output tax on supplies to registered persons is at or below ₹2.5 lakh and Aadhaar authentication can be completed. Select No in every other case. The GST portal shows this as the field \"Option for registration under Rule 14A\" in the Business Details part of the application." },
    { table: { caption: "Yes or No on the Rule 14A field (from the GST portal registration tutorial)", head: ["Your position", "Select", "What the portal does"], rows: [
      ["Monthly output tax on supplies to registered persons is ₹2.5 lakh or less, and Aadhaar authentication is possible", "Yes", "A declaration checkbox appears. You must tick it before you can save and continue."],
      ["Monthly output tax on supplies to registered persons is above ₹2.5 lakh", "No", "The application follows the normal registration route."],
      ["Aadhaar authentication cannot be completed", "No", "With Rule 14A on Yes, the portal needs Aadhaar authentication on Yes too, and shows an error if it is No."],
      ["A Rule 14A registration already exists in that State under the same PAN", "No", "Only No can be selected."],
      ["You also see the Rule 14B option", "Yes on one at most", "Rule 14A and Rule 14B cannot be chosen together. Choosing one disables the other."]
    ] } },
    { h2: "Worked example: Yes or No for two traders" },
    { p: "Our own arithmetic, with assumed round figures. Trader A sells goods taxed at 18% and expects ₹10,00,000 of sales to registered buyers in a month. The output tax is ₹10,00,000 × 18% = ₹1,80,000. That is below ₹2,50,000, so Yes is open, provided Aadhaar authentication works and no Rule 14A registration exists in that State on the same PAN." },
    { p: "Trader B sells the same goods and expects ₹16,00,000 of sales to registered buyers in a month. The output tax is ₹16,00,000 × 18% = ₹2,88,000. That is above ₹2,50,000. Trader B selects No and applies through the normal registration route." },
    { h2: "Common mistakes on the Rule 14A screen" },
    { ul: [
      "Choosing Yes when Aadhaar authentication cannot be completed. Check the Aadhaar-linked mobile number first, because the portal needs Aadhaar authentication to be Yes along with Rule 14A.",
      "Choosing Yes when a Rule 14A registration already exists in that State under the same PAN. Only No can be selected in that case, so choose No.",
      "Choosing Yes and not ticking the declaration. The portal shows an error at Save and Continue until the box is ticked.",
      "Assuming Rule 14A and Rule 14B can both be chosen. Select Yes on one at most, because selecting one disables the other.",
      "Applying to withdraw with a return still unfiled. File every return due first, then apply on Form GST REG-32."
    ] },
    { h2: "Rule 14B is a separate option" },
    { p: "Rule 14B is a separate portal option for small e-commerce sellers. It cannot be chosen together with Rule 14A." },
    { h2: "What to keep ready" },
    { ul: [
      "PAN of the business and of the proprietor, partners or directors.",
      "Aadhaar of the authorised signatory and promoters, with the mobile number linked for OTP.",
      "Proof of the business address and a bank account.",
      "A realistic estimate of your monthly B2B output tax."
    ] },
    { h2: "How we help at Income N Filing" },
    { p: "We check whether you qualify, tell you before we opt you in, and prepare the application. One person prepares it and another checks it before submission. We confirm the scope and fee in writing first, and government charges, if any, are separate. Our office is at New Ballygunge Palace, Kolkata, and we register businesses across India. Plans and fees are on the [GST price page](/pricing/gst). If you sell services as a freelancer, our guide on [which taxes apply to a freelancer in Kolkata](/blog/freelancer-in-kolkata-which-taxes-apply-2026-27) covers when GST registration becomes compulsory." },
    { sources: [
      { name: "GST Council newsletter, November 2025 (simplified registration under Rule 14A)", url: "https://www.gstcouncil.gov.in/sites/default/files/2025-12/newsletter_november_2025.pdf" },
      { name: "GST portal tutorial: Apply for Registration, Normal Taxpayer", url: "https://tutorial.gst.gov.in/userguide/registration/Apply_for_Registration_Normal_Taxpayer.htm" },
      { name: "GST portal tutorial: FAQs on application under Rule 14A", url: "https://tutorial.gst.gov.in/userguide/registration/FAQs_Application_from_Rule_14A.htm" }
    ] },
    { faq: [
      { q: "How long does GST registration take under Rule 14A?", a: "Registration is to be granted electronically within three working days of the ARN, after successful Aadhaar authentication." },
      { q: "Is Rule 14A compulsory?", a: "No. It is an optional route that you select in the registration application. You can apply through the regular process instead." },
      { q: "Is the ₹2.5 lakh limit on turnover or on tax?", a: "On tax. It is your monthly output tax on supplies to registered persons, counting CGST, SGST or UTGST, IGST and compensation cess together. Turnover is not the test." },
      { q: "Can I take two Rule 14A registrations on one PAN?", a: "Not in the same State or Union Territory. A PAN can hold only one registration under Rule 14A there." },
      { q: "Can I withdraw from Rule 14A later?", a: "Yes, on conditions. You must have filed returns for at least one tax period and all returns due, with no amendment, cancellation or Section 29 proceeding pending." },
      { q: "Should I select Yes or No for Rule 14A in GST registration?", a: "Select Yes only if your monthly output tax on supplies to registered persons is at or below ₹2.5 lakh and Aadhaar authentication can be completed, and no Rule 14A registration already exists in that State under the same PAN. Select No in every other case." },
      { q: "What happens if I select No for Rule 14A?", a: "Your application follows the normal registration route." },
      { q: "Do I need Aadhaar authentication to select Yes?", a: "Yes. With Rule 14A on Yes, Aadhaar authentication must also be Yes, or the portal shows an error." },
      { q: "Can I select Rule 14A and Rule 14B together?", a: "No. The two options cannot be chosen together, and choosing one disables the other." },
      { q: "Which form is used to withdraw from Rule 14A?", a: "Form GST REG-32, applied for on the GST portal. The conditions are in the section on leaving the scheme above." },
      { q: "What if I do not qualify?", a: "You apply through the regular route. That can take longer and may involve queries from the officer." }
    ] }
  ]
},
{
  slug: "income-tax-notice-received-what-to-do-first",
  tag: "Income tax · Notices",
  image: "/images/blog/income-tax-notice-received-what-to-do-first.webp",
  title: "Income Tax Notice Received? What to Do First",
  metaTitle: "Income Tax Notice Received? First Steps | Income N Filing",
  description: "Got a notice from the Income Tax Department? How to verify it, find the section it is under, and reply on the e-filing portal before the date.",
  date: "2026-11-20",
  updated: "2027-01-02",
  service: "income-tax-notice-handling",
  body: [
  {
    "takeaways": [
      "If you got an income tax notice, do not reply or pay yet. First read the section, the assessment year and the date in the notice, then check on the e-filing portal that it is genuine, and only then collect your records and reply online before the date written in the notice.",
      "A notice is genuine if it appears under Pending Actions and then e-Proceedings after you log in, or if the portal accepts its Document Identification Number (DIN).",
      "The section number tells you what kind of notice it is. An intimation under section 143(1) is routine, while scrutiny under 143(2) or reassessment under 148 needs a careful, documented reply.",
      "Never ignore a notice, and never pay a demand you have not checked."
    ]
  },
  {
    "h2": "What should I do first when I get an income tax notice?"
  },
  {
    "p": "Read it fully and note four things: the section, the assessment year, what is being asked, and the date by which you must respond. Then verify it on the e-filing portal before you reply, pay or send anything."
  },
  {
    "p": "Keep the original notice and every attachment exactly as received. If the notice asks you to pay, hold off until you have confirmed the amount against your return. If you would rather hand it over, see our [income tax notice handling](/services/income-tax-notice-handling) service."
  },
  {
    "h2": "How do I check that an income tax notice is genuine?"
  },
  {
    "p": "Log in to the e-filing portal and look for the notice under Pending Actions and then e-Proceedings. If it is not there, use the Authenticate Notice or Order issued by ITD option and enter the DIN printed on the notice."
  },
  {
    "p": "According to the portal's help page, this authentication service works before login, so you do not need your password. You enter the DIN and your mobile number, then confirm with a 6-digit OTP. If the department issued a notice under that DIN, the portal confirms it. If not, it shows that no record was found for the document number."
  },
  {
    "ul": [
      "A notice that cannot be found on your account and fails the DIN check should not be answered or paid until you have checked further.",
      "Do not click links or share an OTP with anyone who contacts you about a notice.",
      "If the notice is real but the details look wrong, such as the wrong year, say so in your response."
    ]
  },
  {
    "h2": "What do the common income tax notice sections mean?"
  },
  {
    "p": "The section number tells you the purpose of the notice, and that decides how much work the reply needs. The sections below are from the Income-tax Act, 1961."
  },
  {
    "table": {
      "caption": "Common notices and what they usually ask for",
      "head": [
        "Section",
        "What it is",
        "What you usually do"
      ],
      "rows": [
        [
          "143(1)",
          "Intimation after your return is processed. It may show a refund, a demand or a difference from your return.",
          "Compare it with your return. Agree, or file a rectification or response if it is wrong."
        ],
        [
          "139(9)",
          "Defective return notice, issued when the return has a defect the department wants fixed.",
          "Correct the defect and file the response on the portal. On the portal you choose Agree and upload the corrected file, or Disagree and give your reason."
        ],
        [
          "142(1)",
          "The officer asks for information or documents before assessment.",
          "Send the documents asked for, through e-Proceedings."
        ],
        [
          "143(2)",
          "Your return has been selected for scrutiny.",
          "Prepare a detailed, documented reply for each point raised."
        ],
        [
          "148 and 148A",
          "Reassessment, where the officer believes income may have escaped assessment. Section 148A is the inquiry step before a 148 notice.",
          "Read the reasons carefully and reply with proof of what was reported."
        ],
        [
          "156",
          "Notice of demand asking you to pay tax.",
          "Check the amount before paying. If it is wrong, respond with proof."
        ]
      ]
    }
  },
  {
    "p": "The Income-tax Act, 2025 has new section numbers and applies from 1 April 2026. Its section 280, headed as the notice where income has escaped assessment, and section 281 are the places where the 148 and 148A subjects now sit, according to the Income Tax Department's own section pages and two concordance tables. Always check which Act and which section your notice names, and reply to that section."
  },
  {"h2": "Notice names shown under e-Proceedings"},
  {"p": "The income tax help page for e-Proceedings lists five kinds of notice and communication, shown here as the page prints them. The section numbers are those of the Income-tax Act, 1961. Match the name on your screen before you start a reply."},
  {"ul": ["Defective Notice u/s 139(9)", "Prima Facie Adjustment u/s 143(1)(a)", "Suo-moto Rectification u/s 154", "Notices issued by Income Tax Authorities", "Seek for Clarification communication"]},
  {"h2": "Where your reply goes"},
  {"p": "You view the notice and submit your response, with attachments, by uploading it on the e-Filing portal under e-Proceedings. A defective return notice is also sent by email, and you can view it by logging in to the portal."},
  {"p": "You can have the reply prepared for you. All our [notice and advisory services](/services/advisory-notices) are listed on one page."},
  {"h2": "If you don't reply to an income tax notice"},
  {"p": "The result depends on what you received. The e-Proceedings help page states it for the two cases below. Don't read either one across to a different notice."},
  {"ul": ["Defective notice under section 139(9): if you fail to respond within the stipulated period, your return may be treated as invalid.", "Seek for Clarification communication: after the due date, CPC will process the return with the information available with them."]},
  {
    "h2": "How much time do I have to respond?"
  },
  {
    "p": "The time limit is the one written in your notice, so use that date and nothing else."
  },
  {
    "p": "If you cannot meet the date, the portal's e-Proceedings screen has a Seek Adjournment option for notices from the Assessing Officer. Ask early and keep the transaction record."
  },
  {
    "h2": "Documents to keep ready"
  },
  {
    "ul": [
      "The notice with its DIN, and any earlier correspondence on the same matter.",
      "A copy of the return you filed and its acknowledgement.",
      "Form 26AS, the Annual Information Statement (AIS) and the Taxpayer Information Summary (TIS) for the year.",
      "Bank statements, invoices, loan papers, sale or purchase deeds and proofs for each point raised.",
      "Proof of tax already paid, such as challans."
    ]
  },
  {
    "p": "The portal allows attachments of up to 5 MB each on responses to Assessing Officer notices, so keep your files organised before you start."
  },
  {
    "h2": "What not to do after getting a notice"
  },
  {
    "ul": [
      "Do not ignore it. An assessment can be made without your input. Under the Income-tax Act, 1961, failing to comply with a section 142(1) or 143(2) notice can also bring a penalty of ₹10,000 for each failure, under section 272A(1)(d).",
      "Do not pay a demand you have not checked against your return and records.",
      "Do not submit a reply that has not been checked for figures, dates and the year.",
      "Do not file a revised or fresh return unless the notice or the section calls for it."
    ]
  },
  {
    "h2": "Where we come in"
  },
  {
    "p": "We read the notice, match it against your return and records, and tell you in writing what is being asked and what we need from you. One person prepares the reply and another checks it before it goes in. The [income tax pricing](/pricing/income-tax) page shows plan prices, with notice work from Rs 1,249 + 18% GST, and the final fee is confirmed after a consultation. No one can promise how a notice ends, because that depends on the facts and the officer's view. If the notice is about a return you never filed, read [what to do after missing the ITR deadline](/blog/missed-itr-deadline-belated-return-31-december-2026). All our income tax work is listed under [income tax services](/services/income-tax)."
  },
  {
    "sources": [
      { "name": "Income Tax Department: Section 272A of the Income-tax Act, 1961 (penalty for not complying with a notice)", "url": "https://www.incometaxindia.gov.in/w/section-272a-49" },
      {
        "name": "Income Tax Department: Authenticate Notice or Order issued by ITD",
        "url": "https://www.incometax.gov.in/iec/foportal/help/how-to-authenticate-notice"
      },
      {
        "name": "Income Tax Department: Respond to e-Proceedings",
        "url": "https://www.incometax.gov.in/iec/foportal/help/respond-to-e-proceedings"
      },
      {
        "name": "Income Tax Department: Response to defective return notice",
        "url": "https://www.incometaxindia.gov.in/tax-services/response-defective-notice"
      },
      {
        "name": "Income Tax Department: Section 280, Income-tax Act, 2025",
        "url": "https://www.incometaxindia.gov.in/w/section-280-74"
      },
      {"name": "Income Tax Department: e-Proceedings FAQs", "url": "https://www.incometax.gov.in/iec/foportal/help/respond-to-e-proceedings-faq"}
    ]
  },
  {
    "faq": [
      {
        "q": "Is every income tax notice a sign of trouble?",
        "a": "No. A section 143(1) intimation is a routine outcome of processing your return. Read it, compare it with your return, and respond only if something is wrong."
      },
      {
        "q": "Can I reply to a notice without visiting an office?",
        "a": "Yes. Most replies go in online through Pending Actions and then e-Proceedings on the e-filing portal, and you get a transaction ID after submitting."
      },
      {
        "q": "What if I cannot find the notice on my portal account?",
        "a": "Try the Authenticate Notice option with the DIN printed on it. If the portal finds no record for that number, do not reply or pay until you have checked it further."
      },
      {
        "q": "Can someone reply on my behalf?",
        "a": "Yes. The portal lets you add an authorised representative, who then responds to the notice from their own login."
      },
      {
        "q": "What happens if I miss the date?",
        "a": "That depends on the section, but an assessment can be completed without your explanation. If you are close to the date, request an adjournment on the portal at once."
      },
      {"q": "How do I reply to an income tax notice online?", "a": "Log in to the e-Filing portal, open e-Proceedings, view the notice and submit your response with attachments. If the reply date is near, you may Seek Adjournment and request an extension."}
    ]
  },
  {
    "h2": "Your next steps"
  },
  {
    "ul": [
      "Today: read the notice, note the section, year and date, and verify it on the portal.",
      "This week: collect the records listed above and compare the notice with your return.",
      "Before the date in the notice: submit your response online, or ask for more time on the portal.",
      "If you want help, [book a call or send us the notice](/services/income-tax-notice-handling) and we will tell you in writing what is being asked."
    ]
  }
],

},
{
  slug: "missed-itr-deadline-belated-return-31-december-2026",
  tag: "Income tax · ITR filing",
  image: "/images/blog/missed-itr-deadline-belated-return-31-december-2026.webp",
  title: "Missed the Belated ITR Date of 31 Dec 2026? What Is Still Open",
    metaTitle: "Belated ITR FY 2025-26: 31 Dec 2026 Passed, What Is Left",
  description: "The belated return window for FY 2025-26 (AY 2026-27) closed on 31 December 2026. Still open: the updated return (ITR-U) and revising a filed return.",
  date: "2026-11-18",
  updated: "2027-01-02",
  service: "belated-revised-itr-filing",
  body: [
    { takeaways: [
      "The last date for a belated return for AY 2026-27 was 31 December 2026. It has passed, and the belated window does not reopen.",
      "If you have not filed at all, what remains is the updated return (ITR-U), open until 31 March 2031 for AY 2026-27. It carries additional tax and can't be used to claim a refund.",
      "The late fee under Section 234F is ₹5,000, or ₹1,000 if your total income is ₹5 lakh or less. Interest under Section 234A is 1% for every month or part of a month on tax still unpaid.",
      "A late return loses the carry-forward of losses such as business, speculative and capital losses. House property loss and unabsorbed depreciation are not affected.",
      "You must e-verify within 30 days of uploading. If you verify late, the verification date becomes your filing date.",
      "A return you have already filed can be revised until 31 March 2027, but a new fee under Section 234-I applies to late revisions."
    ] },
    { p: "If you have not filed your income tax return for AY 2026-27 (income earned in FY 2025-26), the original due dates have passed. The belated return window closed on 31 December 2026 as well, and we found no extension notified as on 1 January 2027. What is still open is the updated return, covered near the end of this guide, and revising a return you have already filed. We handle both under [belated and revised ITR filing](/services/belated-revised-itr-filing). The sections on cost and on what a late return loses describe the belated return as it worked until 31 December, and are kept for reference." },
    { h2: "What is a belated return?" },
    { p: "A belated return is a return filed after the original due date, under Section 139(4) of the Income-tax Act, 1961. It uses the same portal and the same ITR forms as a regular return. The difference is the cost and a few benefits you can lose." },
    { p: "The original due date depends on who you are. For AY 2026-27 it was 31 July 2026 for most individuals, including salaried people, and 31 August 2026 for business or professional income that needs no audit. For audit cases the CBDT moved the date from 31 October to 21 November 2026. The belated deadline is the same for everyone." },
    { h2: "What does it cost?" },
    { p: "You pay a fixed fee plus interest, and both depend on your own numbers. The fee has two levels. Interest applies only if tax is still due after TDS and advance tax." },
    { table: { caption: "Cost of a belated return for AY 2026-27", head: ["Charge", "Amount", "When it applies"], rows: [
      ["Late fee, Section 234F", "₹5,000", "Total income above ₹5 lakh"],
      ["Late fee, Section 234F", "₹1,000", "Total income of ₹5 lakh or less"],
      ["Interest, Section 234A", "1% a month or part of a month", "On tax unpaid, counted from the day after your original due date until you file"]
    ] } },
    { p: "An illustration, using our own arithmetic. A salaried person with total income of ₹14,00,000 and ₹9,000 of tax still unpaid after TDS files on 15 December 2026. The original due date was 31 July, so interest runs for five months, August to December: ₹9,000 x 1% x 5 = ₹450. Add the ₹5,000 fee and the delay costs ₹5,450 over the tax itself. If the unpaid tax is ₹10,000 or more, separate interest for short payment of advance tax can apply on top." },
    { h2: "What you lose by filing late" },
    { ul: [
      "Loss carry-forward. Losses such as business losses, speculative losses and capital losses can be carried forward only if the return was filed by the original due date. House property loss and unabsorbed depreciation can still be carried forward.",
      "Regime choice. For an individual with no business income, the old tax regime is chosen in a return filed on time, so a belated return is generally worked out under the new regime. Check this before you count on old-regime deductions.",
      "Time. A refund is processed only after you file, so a late return means a later refund."
    ] },
    { h2: "Do not stop at uploading" },
    { p: "A return is complete only when it is verified. You have 30 days from uploading to e-verify. If you verify after that, the date of verification is treated as the date of filing, and the consequences of late filing follow. This still matters if you uploaded in the last days of December 2026. A return not verified within 30 days can end up counted as filed on the verification date, after the window has closed, so we verify on the same day wherever the client's Aadhaar OTP or net banking is available." },
    { h2: "What about a revised return?" },
    { p: "If you have already filed and found a mistake, you can revise. This changed for AY 2026-27. A revised return under Section 139(5) can now be filed until 31 March 2027, or until assessment is completed if that is earlier. A belated return can also be revised." },
    { ul: [
      "The new Section 234-I sets a fee for late revisions: ₹1,000 where total income does not exceed ₹5 lakh and ₹5,000 in any other case.",
      "The Budget's notes on clauses place this fee on returns revised after nine months from the end of the financial year, that is after 31 December 2026. A revision made now falls after that date, so check the portal for the fee before you revise."
    ] },
    { p: "Some older pages still give 31 December as the last date for revision. That was the earlier rule." },
    { h2: "What to keep ready" },
    { ul: [
      "PAN and Aadhaar, and your bank account details.",
      "Form 16 (if salaried), Form 26AS and AIS.",
      "Interest certificates, capital gains statements and rent or home loan details.",
      "Details of any advance tax or self-assessment tax already paid."
    ] },
    { h2: "Now that 31 December has passed" },
    { p: "The belated window does not reopen. What remains is the updated return (ITR-U) under Section 139(8A), which for AY 2026-27 can be filed until 31 March 2031. It carries additional tax that rises the later you file, and it can't be used to claim a refund or increase one. It's a way to report income and pay tax, not a second chance at a normal return." },
    { h2: "How we handle it at Income N Filing" },
    { p: "Every file is prepared by one person and verified by another, before and after filing. We confirm the scope and fee in writing before we start, and you can see progress as it happens. If the department has already written to you about the missing return, read our guide on [what to do first with an income tax notice](/blog/income-tax-notice-received-what-to-do-first). Our office is at New Ballygunge Palace, Kolkata, and we file for clients across India. All our income tax work is listed under [income tax services](/services/income-tax)." },
    { sources: [
      { name: "Income Tax Department: income tax returns help page (belated and revised returns)", url: "https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/income-tax-returns" },
      { name: "Income Tax Department: interest and fees (Sections 234A and 234F)", url: "https://www.incometaxindia.gov.in/w/interest-and-fees" },
      { name: "Income Tax Department: Section 80 (carry-forward of losses)", url: "https://www.incometaxindia.gov.in/w/section-80-47" },
      { name: "Income Tax Department: Section 234-I (fee for a revised return)", url: "https://www.incometaxindia.gov.in/w/section-234i" },
      { name: "CBDT Circular 07/2026 (due date for audit cases)", url: "https://incometaxindia.gov.in/documents/d/guest/circular-7-2026-pdf" },
      { name: "Income Tax Department: 30-day e-verification FAQs", url: "https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/itr-v-faqs30-days-timeline-e-verification-returns" },
      { name: "Income Tax Department: updated return tutorial", url: "https://incometaxindia.gov.in/Tutorials/51.Updated-Return.pdf" }
    ] },
    { faq: [
      { q: "What is the last date for a belated ITR for AY 2026-27?", a: "It was 31 December 2026, or before assessment is completed, whichever is earlier, as per the Income Tax Department. That date has passed." },
      { q: "Is there a fee for filing late?", a: "Yes, a late fee under Section 234F of ₹5,000, or ₹1,000 if total income is ₹5 lakh or less, plus interest of 1% for every month or part of a month on unpaid tax." },
      { q: "Can I carry forward losses in a belated return?", a: "Not business, speculative or capital losses. Those need a return filed by the original due date. House property loss and unabsorbed depreciation can still be carried forward." },
      { q: "What is the last date to revise a return for AY 2026-27?", a: "31 March 2027, or before assessment is completed if that is earlier. A fee under the new Section 234-I applies to late revisions." },
      { q: "What if I upload the return but forget to verify it?", a: "You have 30 days to e-verify. If you verify later, the verification date is treated as the filing date, and a return that is never verified is treated as invalid." },
      { q: "Can I still file after 31 December 2026?", a: "No. The belated return window closed on that date. An updated return (ITR-U) can be filed until 31 March 2031 for AY 2026-27 with additional tax, but it cannot be used to claim a refund. Work out the additional tax first, or ask us to, before you decide." }
    ] }
  ]
},
];

export const POST_BY_SLUG = Object.fromEntries(POSTS.map((p) => [p.slug, p]));
