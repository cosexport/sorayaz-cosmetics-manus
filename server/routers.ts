import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { createContactRequest } from "./db";
import nodemailer from 'nodemailer';

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  contact: router({
    submit: publicProcedure
      .input((val: unknown) => {
        if (typeof val !== 'object' || val === null) throw new Error('Invalid input');
        const obj = val as Record<string, unknown>;
        return {
          companyName: String(obj.companyName || ''),
          firstName: String(obj.firstName || ''),
          lastName: String(obj.lastName || ''),
          country: String(obj.country || ''),
          partnershipType: String(obj.partnershipType || ''),
          message: String(obj.message || ''),
          email: String(obj.email || ''),
          phone: String(obj.phone || ''),
        };
      })
      .mutation(async ({ input }) => {
        try {
          const result = await createContactRequest({
            companyName: input.companyName,
            firstName: input.firstName,
            lastName: input.lastName,
            country: input.country,
            partnershipType: input.partnershipType,
            message: input.message,
            email: input.email || undefined,
            phone: input.phone || undefined,
          });

          // Send email notification
          try {
            const transporter = nodemailer.createTransport({
              host: process.env.SMTP_HOST || 'localhost',
              port: parseInt(process.env.SMTP_PORT || '587'),
              secure: process.env.SMTP_SECURE === 'true',
              auth: process.env.SMTP_USER && process.env.SMTP_PASSWORD ? {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASSWORD,
              } : undefined,
            });

            const emailContent = `
              <h2>New Contact Request from Soraya'z Cosmetics</h2>
              <p><strong>Company Name:</strong> ${input.companyName}</p>
              <p><strong>Contact Name:</strong> ${input.firstName} ${input.lastName}</p>
              <p><strong>Email:</strong> ${input.email}</p>
              <p><strong>Phone:</strong> ${input.phone || 'Not provided'}</p>
              <p><strong>Country:</strong> ${input.country}</p>
              <p><strong>Partnership Type:</strong> ${input.partnershipType}</p>
              <p><strong>Message:</strong></p>
              <p>${input.message.replace(/\n/g, '<br>')}</p>
            `;

            await transporter.sendMail({
              from: process.env.SMTP_FROM || 'noreply@sorayazcosmetics.com',
              to: 'sales@sorayazcosmetics.com',
              subject: `New Partnership Inquiry from ${input.companyName}`,
              html: emailContent,
              replyTo: input.email,
            });
          } catch (emailError) {
            console.error('Failed to send email:', emailError);
          }

          return { success: true, id: result?.id };
        } catch (error) {
          console.error('Failed to submit contact form:', error);
          throw error;
        }
      }),
  }),
});

export type AppRouter = typeof appRouter;
