// The question bank. Each question is one { ... } block.
// To add a question, copy a block, give it a new id, and change the text.
//   answer = the position of the correct choice, counting from 0
//            (0 = first choice, 1 = second, 2 = third, 3 = fourth)
//   why    = the explanation shown after she answers

const QUESTIONS = [
  // ---------- General insurance concepts ----------
  {
    id: "g1", topic: "General Concepts",
    q: "Insurance is a method of handling risk by:",
    choices: ["Avoiding it", "Transferring it", "Retaining it", "Reducing it"],
    answer: 1,
    why: "Buying insurance transfers the financial risk of a loss from the insured to the insurance company."
  },
  {
    id: "g2", topic: "General Concepts",
    q: "Which type of risk is insurable?",
    choices: ["Speculative risk", "Gambling risk", "Pure risk", "Investment risk"],
    answer: 2,
    why: "Pure risk has only a chance of loss or no loss, never a gain. Speculative risk (like gambling or investing) can also bring a gain, so it is not insurable."
  },
  {
    id: "g3", topic: "General Concepts",
    q: "An insurance contract where only the insurer makes a legally enforceable promise is called:",
    choices: ["Unilateral", "Aleatory", "Conditional", "Adhesion"],
    answer: 0,
    why: "In a unilateral contract only one party (the insurer) promises to do something. The insured can stop paying premiums without being sued."
  },
  {
    id: "g4", topic: "General Concepts",
    q: "Because the insurer writes the contract, any unclear wording is interpreted in favor of the insured. This is because insurance is a contract of:",
    choices: ["Indemnity", "Adhesion", "Utmost good faith", "Consideration"],
    answer: 1,
    why: "In a contract of adhesion, one party writes it and the other must 'take it or leave it', so courts settle ambiguities in favor of the insured."
  },
  {
    id: "g5", topic: "General Concepts",
    q: "An insurance contract involves an exchange of unequal amounts (a small premium for a possibly large benefit). This makes it:",
    choices: ["Unilateral", "Conditional", "Aleatory", "Personal"],
    answer: 2,
    why: "Aleatory means the amounts exchanged are unequal and depend on an uncertain event."
  },
  {
    id: "g6", topic: "General Concepts",
    q: "Statements on an insurance application that the applicant believes are true to the best of their knowledge are called:",
    choices: ["Warranties", "Representations", "Concealments", "Guarantees"],
    answer: 1,
    why: "Representations are believed to be true. Warranties are statements guaranteed to be absolutely true, which are generally not required of applicants."
  },
  {
    id: "g7", topic: "General Concepts",
    q: "Which of these is NOT one of the four elements of a legal contract?",
    choices: ["Offer and acceptance", "Consideration", "Competent parties", "A licensed agent"],
    answer: 3,
    why: "The four elements are agreement (offer and acceptance), consideration, competent parties, and legal purpose. An agent is not required."
  },
  {
    id: "g8", topic: "General Concepts",
    q: "The authority written into an agent's contract with the insurer is called:",
    choices: ["Express authority", "Implied authority", "Apparent authority", "Assumed authority"],
    answer: 0,
    why: "Express authority is stated in writing. Implied authority is what the agent reasonably needs to carry it out. Apparent authority is what the public reasonably believes the agent has."
  },
  {
    id: "g9", topic: "General Concepts",
    q: "If an applicant is declined because of information in a consumer report, the Fair Credit Reporting Act requires the insurer to:",
    choices: ["Refund double the premium", "Tell the applicant the name and address of the reporting agency", "Issue the policy anyway", "Notify the state insurance commissioner"],
    answer: 1,
    why: "Under the FCRA, the applicant must be told which reporting agency supplied the information so they can review and dispute it."
  },
  {
    id: "g10", topic: "General Concepts",
    q: "The Medical Information Bureau (MIB) mainly exists to:",
    choices: ["Pay medical claims", "Help insurers detect fraud and misrepresentation", "Set premium rates", "License insurance agents"],
    answer: 1,
    why: "The MIB is a shared database of medical information from past applications. Insurers use it to spot information an applicant left out."
  },

  // ---------- Life insurance ----------
  {
    id: "l1", topic: "Life Insurance",
    q: "For life insurance, insurable interest must exist:",
    choices: ["At the time of death", "At the time of application", "Both at application and at death", "Only if the beneficiary is a relative"],
    answer: 1,
    why: "Insurable interest must exist when the policy is applied for. It does not have to exist when the claim is paid."
  },
  {
    id: "l2", topic: "Life Insurance",
    q: "Which type of life insurance provides pure protection with no cash value?",
    choices: ["Whole life", "Universal life", "Term life", "Variable life"],
    answer: 2,
    why: "Term insurance only pays if the insured dies during the term. It builds no cash value, which is why it is the least expensive."
  },
  {
    id: "l3", topic: "Life Insurance",
    q: "Decreasing term insurance is most commonly used to cover:",
    choices: ["A mortgage", "Retirement income", "College savings", "Funeral costs"],
    answer: 0,
    why: "The death benefit shrinks over time, matching a loan balance such as a mortgage that is being paid down."
  },
  {
    id: "l4", topic: "Life Insurance",
    q: "Which policy offers flexible premiums and an adjustable death benefit?",
    choices: ["Whole life", "Universal life", "Level term", "Limited pay life"],
    answer: 1,
    why: "Universal life lets the policyowner change premium payments and the death benefit, within limits."
  },
  {
    id: "l5", topic: "Life Insurance",
    q: "Under universal life Option B (Option 2), the death benefit equals:",
    choices: ["The face amount only", "The cash value only", "The face amount plus the cash value", "The premiums paid"],
    answer: 2,
    why: "Option B gives an increasing death benefit: face amount plus cash value. Option A gives a level death benefit."
  },
  {
    id: "l6", topic: "Life Insurance",
    q: "To sell variable life insurance, an agent needs:",
    choices: ["Only a life insurance license", "Only a securities license", "Both a life license and a securities (FINRA) registration", "A property and casualty license"],
    answer: 2,
    why: "Variable life is both insurance and a security, because its cash value is invested in a separate account. Selling it requires both licenses."
  },
  {
    id: "l7", topic: "Life Insurance",
    q: "If a policyowner stops paying premiums and has not chosen a nonforfeiture option, most policies automatically use:",
    choices: ["Cash surrender", "Reduced paid-up insurance", "Extended term insurance", "Accumulation at interest"],
    answer: 2,
    why: "Extended term is the usual automatic option. It uses the cash value to buy term insurance for the same face amount, for as long as the cash value lasts."
  },
  {
    id: "l8", topic: "Life Insurance",
    q: "The nonforfeiture option that gives a smaller amount of permanent coverage with no more premiums is:",
    choices: ["Extended term", "Reduced paid-up", "Cash surrender", "Automatic premium loan"],
    answer: 1,
    why: "Reduced paid-up keeps the same type of permanent coverage, but at a lower face amount that is fully paid for."
  },
  {
    id: "l9", topic: "Life Insurance",
    q: "Dividends paid on a participating life policy are generally not taxable because they are considered:",
    choices: ["Investment gains", "A return of excess premium", "Interest income", "A gift from the insurer"],
    answer: 1,
    why: "Dividends are a refund of premium the insured overpaid, so they are not taxable income. (Interest earned on dividends left with the insurer is taxable.)"
  },
  {
    id: "l10", topic: "Life Insurance",
    q: "Which settlement option gives the largest monthly payment but stops completely when the recipient dies?",
    choices: ["Life income with period certain", "Joint and survivor", "Straight life income (life only)", "Fixed period"],
    answer: 2,
    why: "Life only pays the highest amount because nothing is guaranteed after death: no refund and no further payments."
  },
  {
    id: "l11", topic: "Life Insurance",
    q: "Under the incontestable clause, an insurer usually cannot contest a life policy for misstatements after it has been in force for:",
    choices: ["6 months", "1 year", "2 years", "5 years"],
    answer: 2,
    why: "After 2 years the insurer generally cannot deny a claim because of statements made on the application."
  },
  {
    id: "l12", topic: "Life Insurance",
    q: "If the insured's age was misstated on the application, the insurer will:",
    choices: ["Cancel the policy", "Adjust the benefit to what the premium would have bought at the correct age", "Pay the full face amount", "Refund all premiums"],
    answer: 1,
    why: "The misstatement of age provision adjusts the death benefit to match the premium paid at the correct age."
  },
  {
    id: "l13", topic: "Life Insurance",
    q: "If the insured commits suicide within the suicide clause period (usually 2 years), the insurer will:",
    choices: ["Pay the full death benefit", "Pay nothing at all", "Refund the premiums paid", "Pay half the death benefit"],
    answer: 2,
    why: "During the suicide exclusion period, the insurer's liability is limited to a refund of premiums."
  },
  {
    id: "l14", topic: "Life Insurance",
    q: "To reinstate a lapsed life policy, the policyowner usually must:",
    choices: ["Buy a new policy", "Provide proof of insurability and pay back premiums with interest", "Only pay the next premium", "Wait 2 years"],
    answer: 1,
    why: "Reinstatement typically requires an application within a set period (often 3 years), evidence of insurability, and payment of overdue premiums with interest."
  },
  {
    id: "l15", topic: "Life Insurance",
    q: "The insured and the primary beneficiary die in the same accident, and no one can tell who died first. Under the Uniform Simultaneous Death Act, the proceeds go to:",
    choices: ["The primary beneficiary's estate", "The contingent beneficiary, or the insured's estate if there is none", "The state", "They are split equally"],
    answer: 1,
    why: "The law assumes the insured outlived the primary beneficiary, so the money goes to the contingent beneficiary or, if there is none, the insured's estate."
  },
  {
    id: "l16", topic: "Life Insurance",
    q: "An irrevocable beneficiary:",
    choices: ["Can be changed at any time by the owner", "Cannot be changed without the beneficiary's consent", "Receives the cash value while the insured is alive", "Must be a family member"],
    answer: 1,
    why: "Once a beneficiary is named as irrevocable, the policyowner needs their written consent to change them or to borrow against the policy."
  },
  {
    id: "l17", topic: "Life Insurance",
    q: "Which clause protects life insurance proceeds from the beneficiary's creditors?",
    choices: ["Facility of payment", "Spendthrift clause", "Assignment clause", "Entire contract clause"],
    answer: 1,
    why: "The spendthrift clause prevents the beneficiary's creditors from claiming the proceeds before they are paid out."
  },
  {
    id: "l18", topic: "Life Insurance",
    q: "Which rider keeps a policy in force without premium payments if the insured becomes totally disabled?",
    choices: ["Guaranteed insurability", "Accidental death", "Waiver of premium", "Cost of living"],
    answer: 2,
    why: "Waiver of premium waives premiums during total disability, usually after a waiting period such as 6 months."
  },
  {
    id: "l19", topic: "Life Insurance",
    q: "Which rider lets the insured buy more coverage at set ages without proving insurability?",
    choices: ["Guaranteed insurability", "Waiver of premium", "Payor benefit", "Term rider"],
    answer: 0,
    why: "Guaranteed insurability (also called guaranteed purchase option) allows extra coverage at specified ages or life events, with no medical exam."
  },
  {
    id: "l20", topic: "Life Insurance",
    q: "A juvenile policy rider that waives premiums if the adult paying them dies or becomes disabled is the:",
    choices: ["Waiver of premium rider", "Payor benefit rider", "Children's term rider", "Return of premium rider"],
    answer: 1,
    why: "The payor benefit rider protects a child's policy if the payor (usually a parent) dies or is disabled."
  },
  {
    id: "l21", topic: "Life Insurance",
    q: "Life insurance death benefits paid to a named beneficiary in a lump sum are generally:",
    choices: ["Fully taxable as income", "Free of income tax", "Taxed at 50%", "Taxed only above $10,000"],
    answer: 1,
    why: "Lump-sum death benefits are generally received income-tax free. Interest earned when proceeds are paid out over time is taxable."
  },
  {
    id: "l22", topic: "Life Insurance",
    q: "Which exchange qualifies as tax-free under Section 1035?",
    choices: ["Annuity to life insurance", "Life insurance to annuity", "Life insurance to a savings account", "Annuity to cash"],
    answer: 1,
    why: "Section 1035 allows life to life, life to annuity, and annuity to annuity. Annuity to life is not allowed."
  },
  {
    id: "l23", topic: "Life Insurance",
    q: "A life policy that fails the 7-pay test becomes a:",
    choices: ["Modified endowment contract (MEC)", "Term policy", "Variable policy", "Group policy"],
    answer: 0,
    why: "A policy funded too quickly (failing the 7-pay test) becomes a MEC, and loans and withdrawals lose some tax advantages."
  },
  {
    id: "l24", topic: "Life Insurance",
    q: "The main purpose of an annuity is to protect against:",
    choices: ["Dying too soon", "Living too long and running out of money", "Disability", "Property loss"],
    answer: 1,
    why: "Life insurance protects against dying too soon. An annuity provides income that can last a lifetime."
  },
  {
    id: "l25", topic: "Life Insurance",
    q: "In key person life insurance, who is the owner and beneficiary?",
    choices: ["The key employee", "The employee's family", "The business", "The insurer"],
    answer: 2,
    why: "The business owns the policy, pays the premiums (not tax-deductible), and receives the benefit if the key person dies."
  },
  {
    id: "l26", topic: "Life Insurance",
    q: "An employee leaving a job usually has how long to convert group life coverage to an individual policy without proving insurability?",
    choices: ["10 days", "31 days", "60 days", "6 months"],
    answer: 1,
    why: "Group life conversion is generally allowed within 31 days after coverage ends, with no evidence of insurability."
  },
  {
    id: "l27", topic: "Life Insurance",
    q: "A terminally or chronically ill person selling their life policy to a third party for cash is called a:",
    choices: ["Policy loan", "Viatical settlement", "1035 exchange", "Surrender"],
    answer: 1,
    why: "In a viatical settlement, the third party pays less than the face amount, becomes the owner and beneficiary, and collects the death benefit."
  },

  // ---------- Health insurance ----------
  {
    id: "h1", topic: "Health Insurance",
    q: "The time a disabled person must wait before disability income benefits begin is the:",
    choices: ["Probationary period", "Elimination period", "Grace period", "Benefit period"],
    answer: 1,
    why: "The elimination period works like a deductible measured in time. A longer elimination period means a lower premium."
  },
  {
    id: "h2", topic: "Health Insurance",
    q: "A probationary period in a health policy applies to:",
    choices: ["Accidents only", "Sickness only", "Both accident and sickness", "Pre-existing injuries only"],
    answer: 1,
    why: "The probationary period is a waiting period at the start of the policy, before sickness is covered. Accidents are usually covered right away."
  },
  {
    id: "h3", topic: "Health Insurance",
    q: "Which definition of total disability is most favorable to the insured?",
    choices: ["Any occupation", "Own occupation", "Presumptive", "Partial"],
    answer: 1,
    why: "'Own occupation' pays if the insured cannot work in their own job, even if they could do some other job."
  },
  {
    id: "h4", topic: "Health Insurance",
    q: "A major medical plan has a $1,000 deductible and 80/20 coinsurance. On a $5,000 covered bill, how much does the insured pay?",
    choices: ["$1,000", "$1,800", "$2,000", "$800"],
    answer: 1,
    why: "The insured pays the $1,000 deductible, then 20% of the remaining $4,000 ($800). That totals $1,800."
  },
  {
    id: "h5", topic: "Health Insurance",
    q: "In an HMO, the primary care physician who must refer members to specialists is called the:",
    choices: ["Gatekeeper", "Underwriter", "Administrator", "Provider of record"],
    answer: 0,
    why: "HMOs use a primary care physician as a 'gatekeeper' who controls referrals to specialists."
  },
  {
    id: "h6", topic: "Health Insurance",
    q: "Which plan type lets members see doctors outside the network, but at a higher cost?",
    choices: ["HMO", "PPO", "Medicaid", "Indemnity-only dental"],
    answer: 1,
    why: "A PPO pays more for in-network care but still covers out-of-network care at a lower rate."
  },
  {
    id: "h7", topic: "Health Insurance",
    q: "Under the uniform provisions, written notice of a claim must usually be given to the insurer within:",
    choices: ["10 days", "20 days", "31 days", "90 days"],
    answer: 1,
    why: "Notice of claim is due within 20 days of the loss, or as soon as reasonably possible."
  },
  {
    id: "h8", topic: "Health Insurance",
    q: "After receiving notice of a claim, the insurer must send claim forms within:",
    choices: ["7 days", "15 days", "30 days", "60 days"],
    answer: 1,
    why: "Claim forms are due within 15 days. If the insurer doesn't send them, the insured can submit proof of loss in their own words."
  },
  {
    id: "h9", topic: "Health Insurance",
    q: "Under the uniform provisions, proof of loss must usually be filed within:",
    choices: ["20 days", "60 days", "90 days", "1 year"],
    answer: 2,
    why: "Proof of loss is due within 90 days of the loss. It can be accepted up to 1 year later if filing earlier wasn't reasonably possible."
  },
  {
    id: "h10", topic: "Health Insurance",
    q: "Under the uniform provisions, the grace period for a health policy with monthly premiums is at least:",
    choices: ["7 days", "10 days", "31 days", "60 days"],
    answer: 1,
    why: "Grace periods are 7 days for weekly premiums, 10 days for monthly, and 31 days for all others."
  },
  {
    id: "h11", topic: "Health Insurance",
    q: "Under the legal actions provision, an insured must wait how long after filing proof of loss before suing the insurer?",
    choices: ["30 days", "60 days", "90 days", "3 years"],
    answer: 1,
    why: "The insured must wait 60 days after proof of loss, and cannot sue more than 3 years after it."
  },
  {
    id: "h12", topic: "Health Insurance",
    q: "If an insured changes to a more hazardous occupation, the change of occupation provision lets the insurer:",
    choices: ["Cancel the policy", "Reduce benefits to what the premium would buy for the riskier job", "Double the premium", "Deny all claims"],
    answer: 1,
    why: "Benefits are adjusted to what the premium paid would buy at the riskier occupation's rates. A safer job can lead to a premium refund."
  },
  {
    id: "h13", topic: "Health Insurance",
    q: "A health policy the insurer cannot cancel and whose premium cannot be raised is:",
    choices: ["Guaranteed renewable", "Noncancellable", "Conditionally renewable", "Optionally renewable"],
    answer: 1,
    why: "Noncancellable locks in both coverage and premium. Guaranteed renewable cannot be cancelled, but premiums can rise for an entire class."
  },
  {
    id: "h14", topic: "Health Insurance",
    q: "Medicare Part B mainly covers:",
    choices: ["Hospital stays", "Doctor services and outpatient care", "Prescription drugs", "Long-term custodial care"],
    answer: 1,
    why: "Part A covers hospital care, Part B doctors and outpatient care, Part C is Medicare Advantage, and Part D covers prescription drugs."
  },
  {
    id: "h15", topic: "Health Insurance",
    q: "Medicare supplement (Medigap) open enrollment lasts 6 months, beginning when the person is 65 or older and:",
    choices: ["Retires", "Enrolls in Medicare Part B", "Applies for Social Security", "Enrolls in Part D"],
    answer: 1,
    why: "During this window the person cannot be refused Medigap coverage or charged more because of health."
  },
  {
    id: "h16", topic: "Health Insurance",
    q: "The free look period for a Medicare supplement policy is:",
    choices: ["10 days", "20 days", "30 days", "60 days"],
    answer: 2,
    why: "Medicare supplement policies have a 30-day free look period for a full refund."
  },
  {
    id: "h17", topic: "Health Insurance",
    q: "Medicaid is:",
    choices: ["Federal health insurance for people 65 and older", "A joint federal-state program for people with low income", "Private insurance for retirees", "Workers' compensation"],
    answer: 1,
    why: "Medicaid is run by each state with federal funding, for people with limited income and assets. Medicare is the federal program mainly for people 65+."
  },
  {
    id: "h18", topic: "Health Insurance",
    q: "A tax-qualified long-term care policy usually begins paying when the insured cannot perform how many activities of daily living (ADLs), or has a cognitive impairment?",
    choices: ["1 of 6", "2 of 6", "3 of 6", "4 of 6"],
    answer: 1,
    why: "The trigger is being unable to do 2 of the 6 ADLs (bathing, dressing, eating, toileting, transferring, continence), or a cognitive impairment."
  },
  {
    id: "h19", topic: "Health Insurance",
    q: "COBRA applies to employers with at least how many employees?",
    choices: ["2", "10", "20", "50"],
    answer: 2,
    why: "COBRA covers employers with 20 or more employees."
  },
  {
    id: "h20", topic: "Health Insurance",
    q: "An employee who quits can usually keep group health coverage under COBRA for up to:",
    choices: ["6 months", "12 months", "18 months", "36 months"],
    answer: 2,
    why: "Coverage lasts 18 months after a job ends or hours are cut. Some dependent events (such as divorce or the employee's death) allow up to 36 months."
  },
  {
    id: "h21", topic: "Health Insurance",
    q: "A Health Savings Account (HSA) must be paired with a:",
    choices: ["HMO", "High-deductible health plan", "Medicare supplement", "Disability policy"],
    answer: 1,
    why: "Only people covered by a qualifying high-deductible health plan (HDHP) can contribute to an HSA."
  },
  {
    id: "h22", topic: "Health Insurance",
    q: "When an individual pays their own disability income premiums, the benefits are:",
    choices: ["Fully taxable", "Tax-free", "Taxed at half", "Taxable only above $50,000"],
    answer: 1,
    why: "Personally paid premiums are not deductible, so benefits are tax-free. If the employer pays the premiums, benefits are taxable to the employee."
  },
  {
    id: "h23", topic: "Health Insurance",
    q: "In accidental death and dismemberment (AD&D) coverage, the amount paid for accidental death is the:",
    choices: ["Capital sum", "Principal sum", "Face sum", "Indemnity sum"],
    answer: 1,
    why: "The principal sum is paid for death (or loss of two limbs or both eyes). The capital sum, a percentage of it, is paid for losing one limb or one eye."
  },
  {
    id: "h24", topic: "Health Insurance",
    q: "The coordination of benefits provision in group health exists to:",
    choices: ["Raise benefits", "Prevent a person from collecting more than 100% of their costs from two plans", "Combine deductibles", "Cover pre-existing conditions"],
    answer: 1,
    why: "When a person has two plans, one pays first (primary) and the other pays the rest, so the person doesn't profit from a claim."
  },
  {
    id: "h25", topic: "Health Insurance",
    q: "Business overhead expense insurance pays for:",
    choices: ["The owner's personal living expenses", "Business costs such as rent and utilities while the owner is disabled", "Buying out a disabled partner", "Employee salaries after the owner dies"],
    answer: 1,
    why: "BOE keeps the business running during the owner's disability. Premiums are tax-deductible to the business, and benefits are taxable."
  }
];
