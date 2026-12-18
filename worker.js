import { Resend } from "resend";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/send-email") {

      if (request.method !== "POST") {
        return new Response("Method not allowed", { status: 405 });
      }

      try {
        const form = await request.formData();

        const name = form.get("Name");
        const email = form.get("EmailAddress");
        const message = form.get("Message");

        if (!name || !email || !message) {
          return new Response("Please complete all required fields.", {
            status: 400
          });
        }

        const resend = new Resend(env.RESEND_API_KEY);

        const { data, error } = await resend.emails.send({
          from: "The Greengrocer <onboarding@resend.dev>",
          to: ["thegreengrocer@myexoticfruit.com"],
          replyTo: email,
          subject: `Website enquiry from ${name}`,
          text:
            `Hello, my name is ${name}.\n` +
            `You can reply to me at ${email}.\n\n` +
            `${message}\n\n` +
            `Sent from the Greengrocer website.`
        });

        if (error) {
          console.error(error);

          return new Response("Unable to send your message.", {
            status: 500
          });
        }

        // Redirect back to the contact page
        return Response.redirect(
          `${url.origin}/questions/?sent=1#contact-us`,
          303
        );

      } catch (error) {
        console.error(error);

        return new Response("Unable to process your request.", {
          status: 500
        });
      }
    }

    // Serve the normal website
    return env.ASSETS.fetch(request);
  }
};