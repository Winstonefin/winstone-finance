// Brand colours kept inline so HTML emails render without external CSS.
const GREEN = "#1B4D2E";
const GOLD = "#C9A227";
const FROST = "#F6F8F5";
const SAGE = "#5C6B61";
const CHARCOAL = "#111816";
const WHITE = "#FFFFFF";
const MIST = "#E0E8E2";

function base(content: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Winstone Finance</title>
</head>
<body style="margin:0;padding:0;background:${FROST};font-family:Inter,Helvetica,Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:${FROST};padding:32px 16px;">
    <tr>
      <td align="center">
        <table width="100%" style="max-width:600px;background:${WHITE};border-radius:12px;overflow:hidden;border:1px solid ${MIST};">
          <!-- Header -->
          <tr>
            <td style="background:linear-gradient(135deg,${GREEN} 0%,#2E7D47 100%);padding:32px 40px;">
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td>
                    <p style="margin:0;font-size:22px;font-weight:700;color:${WHITE};letter-spacing:-0.3px;">Winstone Finance</p>
                    <p style="margin:4px 0 0;font-size:12px;color:rgba(255,255,255,0.6);letter-spacing:1px;text-transform:uppercase;">Bridge to Your Brighter Future</p>
                  </td>
                  <td align="right">
                    <div style="width:40px;height:40px;border-radius:50%;background:rgba(255,255,255,0.12);display:inline-flex;align-items:center;justify-content:center;">
                      <div style="width:12px;height:12px;border-radius:50%;background:${GOLD};"></div>
                    </div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <!-- Body -->
          ${content}
          <!-- Footer -->
          <tr>
            <td style="background:${FROST};border-top:1px solid ${MIST};padding:24px 40px;text-align:center;">
              <p style="margin:0 0 4px;font-size:12px;color:${SAGE};">Winstone Finance Ltd &nbsp;·&nbsp; FSP1012196</p>
              <p style="margin:0 0 4px;font-size:12px;color:${SAGE};">21 Canal Road, Avondale, Auckland 1026</p>
              <p style="margin:0 0 16px;font-size:12px;color:${SAGE};">0800 946 786 &nbsp;·&nbsp; info@winstonefinance.co.nz</p>
              <p style="margin:0;font-size:11px;color:rgba(92,107,97,0.55);">This email was sent because an application was submitted on winstonefinance.co.nz. Lending criteria and terms apply.</p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function section(title: string, rows: [string, string][]): string {
  const rowsHtml = rows
    .map(
      ([label, value], i) => `
    <tr style="background:${i % 2 === 0 ? WHITE : FROST};">
      <td style="padding:10px 16px;font-size:13px;color:${SAGE};width:48%;border-right:1px solid ${MIST};">${label}</td>
      <td style="padding:10px 16px;font-size:13px;color:${CHARCOAL};font-weight:500;">${value || "—"}</td>
    </tr>`
    )
    .join("");

  return `
  <tr>
    <td style="padding:0 40px;">
      <table width="100%" cellpadding="0" cellspacing="0" style="margin-top:24px;border-radius:8px;overflow:hidden;border:1px solid ${MIST};">
        <tr>
          <td colspan="2" style="background:${GREEN};padding:10px 16px;">
            <p style="margin:0;font-size:11px;font-weight:700;color:${WHITE};letter-spacing:1px;text-transform:uppercase;">${title}</p>
          </td>
        </tr>
        ${rowsHtml}
      </table>
    </td>
  </tr>`;
}

export type ApplicationData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dob: string;
  gender: string;
  maritalStatus: string;
  residencyStatus: string;
  dependents: string;
  licenseType: string;
  licenseNumber: string;
  licenseVersion: string;
  licenseExpiry: string;
  addressLine1: string;
  livingSituation: string;
  timeAtAddressYears: string;
  timeAtAddressMonths: string;
  paymentAmount: string;
  paymentFrequency: string;
  employmentStatus: string;
  weeklyEarnings: string;
  company: string;
  jobTitle: string;
  timeAtEmployerYears: string;
  timeAtEmployerMonths: string;
};

export function buildUserEmail(d: ApplicationData): string {
  const content = `
  <tr>
    <td style="padding:40px 40px 8px;">
      <p style="margin:0 0 12px;font-size:24px;font-weight:700;color:${CHARCOAL};">Thanks, ${d.firstName}!</p>
      <p style="margin:0;font-size:15px;color:${SAGE};line-height:1.7;">
        We've received your finance application and our NZ-based team is already reviewing it.
        You can expect to hear from us within <strong style="color:${CHARCOAL};">24 hours</strong>.
      </p>
    </td>
  </tr>
  <tr>
    <td style="padding:24px 40px 0;">
      <table width="100%" cellpadding="0" cellspacing="0" style="background:${FROST};border:1px solid ${MIST};border-radius:10px;padding:0;overflow:hidden;">
        <tr>
          <td style="padding:20px 24px;border-left:4px solid ${GOLD};">
            <p style="margin:0 0 6px;font-size:12px;font-weight:700;color:${GOLD};letter-spacing:1px;text-transform:uppercase;">What happens next?</p>
            <p style="margin:0 0 8px;font-size:13px;color:${SAGE};line-height:1.65;">1. Our team reviews your application and runs an affordability assessment.</p>
            <p style="margin:0 0 8px;font-size:13px;color:${SAGE};line-height:1.65;">2. A Winstone adviser will call or email you to discuss your options.</p>
            <p style="margin:0;font-size:13px;color:${SAGE};line-height:1.65;">3. Once approved, sign your agreement and you're ready to go.</p>
          </td>
        </tr>
      </table>
    </td>
  </tr>
  <tr>
    <td style="padding:24px 40px 0;">
      <p style="margin:0 0 12px;font-size:13px;color:${SAGE};">In the meantime, if you have any questions:</p>
      <table cellpadding="0" cellspacing="0">
        <tr>
          <td style="padding-right:16px;font-size:13px;color:${CHARCOAL};">📞 <a href="tel:0800946786" style="color:${GREEN};font-weight:600;text-decoration:none;">0800 946 786</a></td>
          <td style="font-size:13px;color:${CHARCOAL};">✉️ <a href="mailto:info@winstonefinance.co.nz" style="color:${GREEN};font-weight:600;text-decoration:none;">info@winstonefinance.co.nz</a></td>
        </tr>
      </table>
    </td>
  </tr>
  <tr>
    <td style="padding:32px 40px 40px;">
      <p style="margin:0 0 16px;font-size:13px;color:${SAGE};">We look forward to helping you get on the road.</p>
      <p style="margin:0;font-size:14px;font-weight:600;color:${CHARCOAL};">The Winstone Finance Team</p>
    </td>
  </tr>`;

  return base(content);
}

export function buildAdminEmail(d: ApplicationData): string {
  const licenseRows: [string, string][] = [["Licence Type", d.licenseType]];
  if (d.licenseType && d.licenseType !== "Overseas Licence" && d.licenseType !== "No Licence") {
    licenseRows.push(
      ["Licence Number", d.licenseNumber],
      ["Licence Version", d.licenseVersion],
      ["Expiry Date", d.licenseExpiry]
    );
  }

  const employmentRows: [string, string][] = [
    ["Employment Status", d.employmentStatus],
    ["Weekly Earnings", d.weeklyEarnings ? `$${d.weeklyEarnings}` : ""],
  ];
  if (d.employmentStatus && !["Beneficiary", "Retired", "Unemployed"].includes(d.employmentStatus)) {
    employmentRows.push(
      ["Employer / Company", d.company],
      ["Job Title", d.jobTitle],
      ["Time at Employer", [d.timeAtEmployerYears && `${d.timeAtEmployerYears}y`, d.timeAtEmployerMonths && `${d.timeAtEmployerMonths}m`].filter(Boolean).join(" ")],
    );
  }

  const submittedAt = new Date().toLocaleString("en-NZ", { timeZone: "Pacific/Auckland", dateStyle: "full", timeStyle: "short" });

  const content = `
  <tr>
    <td style="padding:32px 40px 0;">
      <p style="margin:0 0 6px;font-size:20px;font-weight:700;color:${CHARCOAL};">New Finance Application</p>
      <p style="margin:0;font-size:13px;color:${SAGE};">Submitted: ${submittedAt} (NZT)</p>
    </td>
  </tr>
  ${section("Personal Information", [
    ["Full Name", `${d.firstName} ${d.lastName}`],
    ["Email", d.email],
    ["Phone", d.phone],
    ["Date of Birth", d.dob],
    ["Gender", d.gender],
    ["Marital Status", d.maritalStatus],
    ["Residency Status", d.residencyStatus],
    ["Dependents", d.dependents],
  ])}
  ${section("Driving Licence", licenseRows)}
  ${section("Property & Address", [
    ["Address", d.addressLine1],
    ["Living Situation", d.livingSituation],
    ["Time at Address", [d.timeAtAddressYears && `${d.timeAtAddressYears} years`, d.timeAtAddressMonths && `${d.timeAtAddressMonths} months`].filter(Boolean).join(", ")],
    ["Housing Payment", d.paymentAmount ? `$${d.paymentAmount} ${d.paymentFrequency}` : ""],
  ])}
  ${section("Employment", employmentRows)}
  <tr><td style="padding:32px 40px 8px;"></td></tr>`;

  return base(content);
}
