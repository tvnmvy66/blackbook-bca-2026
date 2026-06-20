import nodemailer from "nodemailer";

export const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,     // your gmail
        pass: process.env.EMAIL_PASS,     // app password
    },
});

export async function sendOrderSuccessMail({
    to,
    name,
    orderId,
    items,
    total,
}) {
    const itemsHtml = items
        .map(
            (i) => `
        <tr>
          <td style="padding: 10px 0; color:#333;">
            ${i.name} × ${i.qty}
          </td>
          <td style="padding: 10px 0; text-align:right; color:#333;">
            ₹${i.price * i.qty}
          </td>
        </tr>
      `
        )
        .join("");

    await transporter.sendMail({
        from: `"AMS Julora" <${process.env.EMAIL_USER}>`,
        to,
        subject: "✨ Your AMS Julora Order is Confirmed",
        html: `
<!DOCTYPE html>
<html>
  <body style="margin:0; padding:0; background:#f6f6f6; font-family: Arial, Helvetica, sans-serif;">
    <table width="100%" cellpadding="0" cellspacing="0">
      <tr>
        <td align="center" style="padding:40px 16px;">
          
          <!-- Card -->
          <table width="100%" style="max-width:520px; background:#ffffff; border-radius:14px; overflow:hidden;">
            
            <!-- Header -->
            <tr>
              <td style="background:linear-gradient(135deg,#f5d7b2,#e7b97a); padding:28px; text-align:center;">
                <h1 style="margin:0; color:#2b1d0e; font-weight:700; letter-spacing:1px;">
                  AMS JULORA
                </h1>
                <p style="margin:6px 0 0; color:#4b3a22;">
                  Fine Jewellery
                </p>
              </td>
            </tr>

            <!-- Body -->
            <tr>
              <td style="padding:32px;">
                <h2 style="margin-top:0; color:#222;">
                  Hey ${name} 👋
                </h2>

                <p style="color:#555; line-height:1.6;">
                  Thank you for choosing <b>AMS Julora</b>.  
                  Your order has been successfully placed and is now being prepared with care.
                </p>

                <p style="margin:18px 0; color:#777;">
                  <b>Order ID:</b> #${orderId}
                </p>

                <!-- Order table -->
                <table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse; margin-top:16px;">
                  ${itemsHtml}
                  <tr>
                    <td style="padding-top:14px; padding-bottom:14px; border-top:0.5px solid #eee; font-weight:semibold;">
                      Tax and Charges
                    </td>
                    <td style="padding-top:14px; padding-bottom:14px; border-top:1px solid #eee; text-align:right; font-weight:semibold;">
                      ₹${(total - items.reduce((sum, i) => sum + i.price * i.qty, 0)).toFixed(2)}
                    </td>
                  </tr>
                  <tr>
                    <td style="padding-top:14px; border-top:1px solid #eee; font-weight:bold;">
                      Total
                    </td>
                    <td style="padding-top:14px; border-top:1px solid #eee; text-align:right; font-weight:bold;">
                      ₹${total}
                    </td>
                  </tr>
                </table>

                <p style="margin-top:28px; color:#555; line-height:1.6;">
                  We’ll notify you as soon as your jewelry ships 💍
                </p>

                <p style="margin-top:32px; color:#777;">
                  With love,<br/>
                  <b>AMS Julora Team</b>
                </p>
              </td>
            </tr>

          </table>

          <!-- Footer -->
          <p style="margin-top:20px; font-size:12px; color:#999;">
            © ${new Date().getFullYear()} AMS Julora. All rights reserved.
          </p>

        </td>
      </tr>
    </table>
  </body>
</html>
    `,
    });
}
